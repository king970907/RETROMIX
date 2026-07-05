import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import SeekBar from "./SeekBar.vue";

describe("SeekBar", () => {
  it("拖曳中(input)不發出 seek,放開(change)才發出", async () => {
    const wrapper = mount(SeekBar, {
      props: { currentTime: 10, duration: 100 },
    });
    const input = wrapper.find("input");
    input.element.value = "42";

    await input.trigger("input");
    expect(wrapper.emitted("seek")).toBeUndefined();

    await input.trigger("change");
    expect(wrapper.emitted("seek")).toEqual([[42]]);
  });

  it("duration 未知時停用", () => {
    const wrapper = mount(SeekBar, {
      props: { currentTime: 0, duration: 0 },
    });
    expect(wrapper.find("input").attributes("disabled")).toBeDefined();
  });
});
