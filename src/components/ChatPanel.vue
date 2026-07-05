<script setup lang="ts">
import { nextTick, ref, watch } from "vue";
import type { ChatMessage } from "@/types/chat.type";
import { formatClock } from "@/utils/time";
import { MAX_MESSAGE_LENGTH } from "@/stores/chat";

const props = defineProps<{
  messages: ChatMessage[];
  disabled?: boolean;
}>();

const emit = defineEmits<{
  send: [text: string];
}>();

const draft = ref("");
const listEl = ref<HTMLElement | null>(null);

function submit() {
  const text = draft.value.trim();
  if (!text) return;
  emit("send", text);
  draft.value = "";
}

// 新訊息進來時捲到底部
watch(
  () => props.messages.length,
  async () => {
    await nextTick();
    if (listEl.value) listEl.value.scrollTop = listEl.value.scrollHeight;
  },
);
</script>

<template>
  <div class="bg-[#161b22] border-pixel p-6">
    <!-- title -->
    <h3
      class="pixel-font text-xs font-bold uppercase tracking-[0.2em] text-[#58a6ff] mb-4 flex items-center gap-2"
    >
      <span class="w-2 h-2 bg-[#58a6ff]"></span>
      Chat_
    </h3>

    <!-- 訊息列表 -->
    <div ref="listEl" class="h-56 overflow-y-auto pr-2 space-y-2">
      <p
        v-for="msg in messages"
        :key="msg.id"
        class="text-xs leading-relaxed break-words"
        :class="{
          'text-[10px] font-mono text-[#30363d] uppercase tracking-widest':
            msg.from === 'system',
        }"
      >
        <template v-if="msg.from === 'system'"> // {{ msg.text }} </template>
        <template v-else>
          <span class="font-mono text-[10px] text-[#30363d] mr-1">{{
            formatClock(msg.at)
          }}</span>
          <span
            class="font-bold uppercase mr-1"
            :class="msg.from === 'self' ? 'text-[#58a6ff]' : 'text-[#8b949e]'"
            >{{ msg.nickname }}:</span
          >
          <span class="text-[#c9d1d9]">{{ msg.text }}</span>
        </template>
      </p>
    </div>

    <!-- 輸入區 -->
    <form class="mt-4" @submit.prevent="submit">
      <div
        class="flex bg-[#0d1117] border border-[#30363d] focus-within:border-[#58a6ff] transition-colors p-1"
      >
        <input
          v-model="draft"
          type="text"
          placeholder="SAY SOMETHING..."
          :maxlength="MAX_MESSAGE_LENGTH"
          :disabled="disabled"
          class="flex-1 bg-transparent p-2 text-sm font-mono text-[#c9d1d9] outline-none disabled:opacity-40"
        />
        <button
          type="submit"
          :disabled="disabled"
          aria-label="送出訊息"
          class="pixel-font bg-[#58a6ff] text-black px-4 font-bold uppercase active:scale-95 transition-transform disabled:opacity-40"
        >
          &gt;
        </button>
      </div>
    </form>
  </div>
</template>
