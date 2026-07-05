import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import ChatPanel from "./ChatPanel.vue";
import type { ChatMessage } from "@/types/chat.type";

const MESSAGES: ChatMessage[] = [
  {
    id: "s1",
    from: "system",
    nickname: "SYSTEM",
    text: "OFFLINE MODE",
    at: 0,
  },
  { id: "m1", from: "self", nickname: "YOU", text: "hello world", at: 0 },
  { id: "m2", from: "peer", nickname: "小華", text: "嗨", at: 0 },
];

describe("ChatPanel", () => {
  it("渲染系統/自己/他人訊息", () => {
    const wrapper = mount(ChatPanel, { props: { messages: MESSAGES } });
    const text = wrapper.text();
    expect(text).toContain("OFFLINE MODE");
    expect(text).toContain("YOU");
    expect(text).toContain("hello world");
    expect(text).toContain("小華");
  });

  it("送出訊息:發出 send 事件並清空輸入框", async () => {
    const wrapper = mount(ChatPanel, { props: { messages: [] } });
    const input = wrapper.find("input");
    await input.setValue("  test message  ");
    await wrapper.find("form").trigger("submit");
    expect(wrapper.emitted("send")).toEqual([["test message"]]);
    expect(input.element.value).toBe("");
  });

  it("空白訊息不送出", async () => {
    const wrapper = mount(ChatPanel, { props: { messages: [] } });
    await wrapper.find("input").setValue("   ");
    await wrapper.find("form").trigger("submit");
    expect(wrapper.emitted("send")).toBeUndefined();
  });

  it("disabled 時輸入框與按鈕停用", () => {
    const wrapper = mount(ChatPanel, {
      props: { messages: [], disabled: true },
    });
    expect(wrapper.find("input").attributes("disabled")).toBeDefined();
    expect(wrapper.find("button").attributes("disabled")).toBeDefined();
  });
});
