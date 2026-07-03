import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import PlaylistManager from "./PlaylistManager.vue";
import type { Track } from "@/types/play.type";

const TRACKS: Track[] = [
  { id: "1", youtubeId: "a", title: "Track One", artist: "Artist A" },
  { id: "2", youtubeId: "b", title: "Track Two", artist: "Artist B" },
];

describe("PlaylistManager", () => {
  it("清單為空時顯示 NO DATA_ 佔位", () => {
    const wrapper = mount(PlaylistManager, {
      props: { playlist: [], currentIndex: -1, isPlaying: false },
    });
    expect(wrapper.text()).toContain("NO DATA_");
  });

  it("渲染所有曲目的標題與演出者", () => {
    const wrapper = mount(PlaylistManager, {
      props: { playlist: TRACKS, currentIndex: 0, isPlaying: false },
    });
    expect(wrapper.text()).toContain("Track One");
    expect(wrapper.text()).toContain("Artist B");
    expect(wrapper.text()).not.toContain("NO DATA_");
  });

  it("播放中的曲目顯示 EQ 指示而非編號", () => {
    const wrapper = mount(PlaylistManager, {
      props: { playlist: TRACKS, currentIndex: 1, isPlaying: true },
    });
    const rows = wrapper.findAll("button[class*='border-l-2']");
    expect(rows[0]!.text()).toContain("01");
    expect(rows[1]!.text()).not.toContain("02");
    expect(rows[1]!.findAll(".eq-bar").length).toBeGreaterThan(0);
  });
});
