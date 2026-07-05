import { onMounted, onUnmounted, watch, type Ref } from "vue";

interface SpinInertiaOptions {
  /** 加減速的漸變時間(ms) */
  rampMs?: number;
  /** 各元素的目標轉速倍率(依 els 的 index);未提供時一律 1 */
  rateOf?: (index: number) => number;
}

/**
 * 以 Web Animations API 控制元素上 CSS 旋轉動畫的 playbackRate,
 * 模擬 CD 碟盤 / 卡帶捲盤的慣性:播放時漸快啟動、暫停時漸慢停下。
 * rateOf 可讓各元素有不同轉速(如卡帶供帶盤/收帶盤的轉速差)。
 */
export function useSpinInertia(
  els: Ref<HTMLElement | null>[],
  isPlaying: () => boolean,
  options: SpinInertiaOptions = {},
) {
  const { rampMs = 800, rateOf } = options;
  const rafIds = new Map<Animation, number>();

  const targetRate = (index: number) => (rateOf ? rateOf(index) : 1);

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
    els.forEach((el, index) => {
      const target = playing ? targetRate(index) : 0;
      for (const anim of el.value?.getAnimations() ?? []) {
        if (instant) {
          anim.playbackRate = target;
          if (!playing) anim.pause();
        } else {
          rampTo(anim, target);
        }
      }
    });
  };

  // 初始狀態直接定格,不跑慣性
  onMounted(() => apply(isPlaying(), true));
  // 播放狀態或任一轉速倍率改變時重新套用
  watch(
    () => [isPlaying(), ...els.map((_, i) => targetRate(i))] as const,
    ([playing]) => apply(Boolean(playing)),
  );
  onUnmounted(() => rafIds.forEach((id) => cancelAnimationFrame(id)));
}
