import { onMounted, onUnmounted, watch, type Ref } from "vue";

/**
 * 以 Web Animations API 控制元素上 CSS 旋轉動畫的 playbackRate,
 * 模擬 CD 碟盤 / 卡帶捲盤的慣性:播放時漸快啟動、暫停時漸慢停下。
 */
export function useSpinInertia(
  els: Ref<HTMLElement | null>[],
  isPlaying: () => boolean,
  rampMs = 800,
) {
  const rafIds = new Map<Animation, number>();

  const rampTo = (anim: Animation, target: number) => {
    const prev = rafIds.get(anim);
    if (prev !== undefined) cancelAnimationFrame(prev);

    const from = anim.playbackRate;
    const start = performance.now();
    if (target > 0) anim.play();

    const step = (now: number) => {
      const t = Math.min((now - start) / rampMs, 1);
      anim.playbackRate = from + (target - from) * t;
      if (t < 1) {
        rafIds.set(anim, requestAnimationFrame(step));
      } else if (target === 0) {
        anim.pause();
      }
    };
    rafIds.set(anim, requestAnimationFrame(step));
  };

  const apply = (playing: boolean, instant = false) => {
    for (const el of els) {
      for (const anim of el.value?.getAnimations() ?? []) {
        if (instant) {
          anim.playbackRate = playing ? 1 : 0;
          if (!playing) anim.pause();
        } else {
          rampTo(anim, playing ? 1 : 0);
        }
      }
    }
  };

  // 初始狀態直接定格,不跑慣性
  onMounted(() => apply(isPlaying(), true));
  watch(isPlaying, (playing) => apply(playing));
  onUnmounted(() => rafIds.forEach((id) => cancelAnimationFrame(id)));
}
