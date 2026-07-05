import { ref } from "vue";
import { defineStore } from "pinia";
import type { ChatMessage } from "@/types/chat.type";

export const MAX_MESSAGE_LENGTH = 500;

/**
 * 聊天狀態。目前為單機模式:訊息僅存在本機。
 * Phase 5 接上房間 WS 後,send 改為發送 chat 訊息、
 * 收到廣播時以 receive 寫入(見 docs/phase5-sync-spec.md)。
 */
export const useChatStore = defineStore("chat", () => {
  const messages = ref<ChatMessage[]>([
    {
      id: "system-offline",
      from: "system",
      nickname: "SYSTEM",
      text: "OFFLINE MODE — 訊息僅本機可見,進入房間後將與成員同步",
      at: Date.now(),
    },
  ]);

  function send(text: string) {
    const trimmed = text.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!trimmed) return;
    messages.value.push({
      id: crypto.randomUUID(),
      from: "self",
      nickname: "YOU",
      text: trimmed,
      at: Date.now(),
    });
  }

  return { messages, send };
});
