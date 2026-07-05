import { computed, ref } from "vue";
import { defineStore } from "pinia";
import type { Track } from "@/types/play.type";
import {
  extractYouTubeId,
  fetchTrackInfo,
  thumbnailUrl,
} from "@/utils/youtube";

const DEMO_PLAYLIST: Track[] = [
  {
    id: "demo-1",
    youtubeId: "dQw4w9WgXcQ",
    title: "Never Gonna Give You Up",
    artist: "Rick Astley",
    thumbnail: thumbnailUrl("dQw4w9WgXcQ"),
  },
  {
    id: "demo-2",
    youtubeId: "y6120QOlsfU",
    title: "Sandstorm",
    artist: "Darude",
    thumbnail: thumbnailUrl("y6120QOlsfU"),
  },
];

export const usePlayerStore = defineStore("player", () => {
  const playlist = ref<Track[]>([...DEMO_PLAYLIST]);
  const currentIndex = ref(0);
  const isPlaying = ref(false);
  const currentTime = ref(0);
  const duration = ref(0);
  const addError = ref<string | null>(null);
  const isAdding = ref(false);
  /** 待執行的 seek 請求;由 YouTubeEngine 監聽並執行實際的 seekTo */
  const seekRequest = ref<{ seconds: number } | null>(null);

  const currentTrack = computed<Track | null>(
    () => playlist.value[currentIndex.value] ?? null,
  );

  function togglePlay() {
    if (!currentTrack.value) return;
    isPlaying.value = !isPlaying.value;
  }

  /** 切到指定 index(循環),並重置播放進度 */
  function goTo(index: number) {
    const len = playlist.value.length;
    if (len === 0) return;
    currentIndex.value = ((index % len) + len) % len;
    currentTime.value = 0;
    duration.value = 0;
  }

  function next() {
    goTo(currentIndex.value + 1);
  }

  function prev() {
    goTo(currentIndex.value - 1);
  }

  /** 跳到指定秒數:樂觀更新 currentTime,實際 seek 由引擎執行 */
  function seek(seconds: number) {
    if (!currentTrack.value) return;
    let target = Math.max(0, seconds);
    if (duration.value > 0) target = Math.min(target, duration.value);
    currentTime.value = target;
    seekRequest.value = { seconds: target };
  }

  /** 點選清單曲目:切歌並直接播放 */
  function select(index: number) {
    if (index < 0 || index >= playlist.value.length) return;
    goTo(index);
    isPlaying.value = true;
  }

  /** 解析網址、抓取影片資訊後加入清單;失敗時寫入 addError */
  async function addFromUrl(url: string): Promise<boolean> {
    addError.value = null;
    const youtubeId = extractYouTubeId(url);
    if (!youtubeId) {
      addError.value = "無法解析 YouTube 網址";
      return false;
    }
    isAdding.value = true;
    try {
      const info = await fetchTrackInfo(youtubeId);
      if (!info) {
        addError.value = "找不到這部影片";
        return false;
      }
      playlist.value.push({
        id: crypto.randomUUID(),
        youtubeId,
        title: info.title,
        artist: info.author,
        thumbnail: thumbnailUrl(youtubeId),
      });
      return true;
    } finally {
      isAdding.value = false;
    }
  }

  function removeTrack(trackId: string) {
    const idx = playlist.value.findIndex((t) => t.id === trackId);
    if (idx === -1) return;
    playlist.value.splice(idx, 1);

    if (playlist.value.length === 0) {
      currentIndex.value = 0;
      isPlaying.value = false;
      currentTime.value = 0;
      duration.value = 0;
      return;
    }
    if (idx < currentIndex.value) {
      currentIndex.value--;
    } else if (idx === currentIndex.value) {
      // 刪除當前曲目:停在同位置(原本的下一首補上),越界則收斂到最後一首
      currentIndex.value = Math.min(
        currentIndex.value,
        playlist.value.length - 1,
      );
      currentTime.value = 0;
      duration.value = 0;
    }
  }

  return {
    playlist,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    addError,
    isAdding,
    seekRequest,
    currentTrack,
    togglePlay,
    next,
    prev,
    seek,
    select,
    addFromUrl,
    removeTrack,
  };
});
