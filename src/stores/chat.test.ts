import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { MAX_MESSAGE_LENGTH, useChatStore } from "./chat";

beforeEach(() => {
  setActivePinia(createPinia());
});

describe("useChatStore", () => {
  it("初始帶有 OFFLINE 系統訊息", () => {
    const chat = useChatStore();
    expect(chat.messages[0]!.from).toBe("system");
  });

  it("send 加入一則 self 訊息並修剪空白", () => {
    const chat = useChatStore();
    chat.send("  hello  ");
    const last = chat.messages[chat.messages.length - 1]!;
    expect(last.from).toBe("self");
    expect(last.text).toBe("hello");
  });

  it("空白訊息不加入", () => {
    const chat = useChatStore();
    const before = chat.messages.length;
    chat.send("   ");
    expect(chat.messages.length).toBe(before);
  });

  it("超長訊息截斷至上限", () => {
    const chat = useChatStore();
    chat.send("a".repeat(MAX_MESSAGE_LENGTH + 100));
    const last = chat.messages[chat.messages.length - 1]!;
    expect(last.text.length).toBe(MAX_MESSAGE_LENGTH);
  });
});
