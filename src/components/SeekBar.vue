<script setup lang="ts">
import { computed, ref } from "vue";

const props = defineProps<{
  currentTime: number;
  duration: number;
}>();

const emit = defineEmits<{
  seek: [seconds: number];
}>();

// 拖曳中改用本地值顯示,避免與每 500ms 的進度回寫互相拉扯
const isDragging = ref(false);
const dragValue = ref(0);

const displayValue = computed(() =>
  isDragging.value
    ? dragValue.value
    : Math.min(props.currentTime, props.duration || 0),
);

const percent = computed(() =>
  props.duration > 0 ? (displayValue.value / props.duration) * 100 : 0,
);

function onInput(e: Event) {
  isDragging.value = true;
  dragValue.value = Number((e.target as HTMLInputElement).value);
}

// change 在放開拖曳 / 鍵盤操作確定時才觸發,此時才真正 seek
function onChange(e: Event) {
  isDragging.value = false;
  emit("seek", Number((e.target as HTMLInputElement).value));
}
</script>

<template>
  <input
    type="range"
    class="pixel-range w-full"
    min="0"
    :max="Math.max(duration, 1)"
    step="1"
    :value="displayValue"
    :disabled="duration <= 0"
    aria-label="播放進度"
    :style="{
      background: `linear-gradient(to right, var(--accent-primary) ${percent}%, var(--pixel-line) ${percent}%)`,
    }"
    @input="onInput"
    @change="onChange"
  />
</template>
