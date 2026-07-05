<script setup lang="ts">
// 隱藏的 YouTube 播放引擎:store 狀態 → 控制 YT player;YT 事件 → 回寫 store。
// UI 元件完全不知道 YouTube 存在,Phase 5 換同步來源時只需要動這一層。
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { usePlayerStore } from "@/stores/player";

const player = usePlayerStore();
const host = ref<HTMLDivElement | null>(null);

let yt: YT.Player | null = null;
let ready = false;
let pollTimer: number | undefined;

let apiPromise: Promise<void> | null = null;
function loadIframeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return apiPromise;
}

function startPolling() {
  stopPolling();
  pollTimer = window.setInterval(() => {
    if (!yt || !ready) return;
    player.currentTime = yt.getCurrentTime() ?? 0;
    player.duration = yt.getDuration() ?? 0;
  }, 500);
}

function stopPolling() {
  if (pollTimer !== undefined) {
    clearInterval(pollTimer);
    pollTimer = undefined;
  }
}

onMounted(async () => {
  await loadIframeApi();
  if (!host.value) return;
  yt = new YT.Player(host.value, {
    width: 1,
    height: 1,
    videoId: player.currentTrack?.youtubeId,
    playerVars: { controls: 0, disablekb: 1, playsinline: 1 },
    events: {
      onReady: () => {
        ready = true;
        if (player.isPlaying) yt?.playVideo();
      },
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.ENDED) {
          // 只有一首時 next() 不會換影片,直接從頭重播
          if (player.playlist.length <= 1) {
            yt?.seekTo(0, true);
            yt?.playVideo();
          } else {
            player.next();
          }
        } else if (e.data === YT.PlayerState.PLAYING) {
          player.isPlaying = true;
          startPolling();
        } else if (e.data === YT.PlayerState.PAUSED) {
          player.isPlaying = false;
          stopPolling();
        }
      },
    },
  });
});

// 切歌:播放中直接載入並自動播,暫停中只 cue 不播
watch(
  () => player.currentTrack?.youtubeId,
  (id) => {
    if (!yt || !ready) return;
    if (!id) {
      yt.stopVideo();
      return;
    }
    if (player.isPlaying) yt.loadVideoById(id);
    else yt.cueVideoById(id);
  },
);

watch(
  () => player.isPlaying,
  (playing) => {
    if (!yt || !ready) return;
    if (playing) yt.playVideo();
    else yt.pauseVideo();
  },
);

// seek:store 每次都會放入新物件,同秒數重複 seek 也會觸發
watch(
  () => player.seekRequest,
  (req) => {
    if (!req || !yt || !ready) return;
    yt.seekTo(req.seconds, true);
  },
);

onBeforeUnmount(() => {
  stopPolling();
  yt?.destroy();
  yt = null;
});
</script>

<template>
  <!-- 1x1 隱藏容器,YT.Player 會把內層 div 換成 iframe -->
  <div
    class="fixed bottom-0 left-0 w-px h-px overflow-hidden opacity-0 pointer-events-none"
    aria-hidden="true"
  >
    <div ref="host"></div>
  </div>
</template>
