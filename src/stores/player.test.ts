import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { createPinia, setActivePinia } from "pinia";
import { usePlayerStore } from "./player";

beforeEach(() => {
  localStorage.clear();
  setActivePinia(createPinia());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("usePlayerStore", () => {
  it("next / prev 循環切歌並重置進度", () => {
    const store = usePlayerStore();
    store.currentTime = 42;
    store.next();
    expect(store.currentIndex).toBe(1);
    expect(store.currentTime).toBe(0);
    store.next();
    expect(store.currentIndex).toBe(0);
    store.prev();
    expect(store.currentIndex).toBe(1);
  });

  it("select 選歌即播放", () => {
    const store = usePlayerStore();
    store.select(1);
    expect(store.currentIndex).toBe(1);
    expect(store.isPlaying).toBe(true);
  });

  it("select 越界時不動作", () => {
    const store = usePlayerStore();
    store.select(99);
    expect(store.currentIndex).toBe(0);
    expect(store.isPlaying).toBe(false);
  });

  it("removeTrack 移除當前曲目後,原本的下一首補上", () => {
    const store = usePlayerStore();
    const secondId = store.playlist[1]!.id;
    store.removeTrack(store.playlist[0]!.id);
    expect(store.currentIndex).toBe(0);
    expect(store.currentTrack?.id).toBe(secondId);
  });

  it("removeTrack 移除當前之前的曲目會修正 currentIndex", () => {
    const store = usePlayerStore();
    store.select(1);
    const currentId = store.currentTrack!.id;
    store.removeTrack(store.playlist[0]!.id);
    expect(store.currentIndex).toBe(0);
    expect(store.currentTrack?.id).toBe(currentId);
  });

  it("清空清單後停止播放且 currentTrack 為 null", () => {
    const store = usePlayerStore();
    store.isPlaying = true;
    for (const track of [...store.playlist]) store.removeTrack(track.id);
    expect(store.playlist.length).toBe(0);
    expect(store.currentTrack).toBeNull();
    expect(store.isPlaying).toBe(false);
  });

  it("seek 樂觀更新 currentTime 並發出 seekRequest", () => {
    const store = usePlayerStore();
    store.duration = 200;
    store.seek(120);
    expect(store.currentTime).toBe(120);
    expect(store.seekRequest?.seconds).toBe(120);
  });

  it("seek 夾在 0 與 duration 之間", () => {
    const store = usePlayerStore();
    store.duration = 100;
    store.seek(-10);
    expect(store.currentTime).toBe(0);
    store.seek(500);
    expect(store.currentTime).toBe(100);
  });

  it("沒有曲目時 seek 不動作", () => {
    const store = usePlayerStore();
    for (const track of [...store.playlist]) store.removeTrack(track.id);
    store.seek(50);
    expect(store.seekRequest).toBeNull();
  });

  it("addFromUrl 成功時加入曲目並帶入標題", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ title: "Test Song", author_name: "Tester" }),
      }),
    );
    const store = usePlayerStore();
    const ok = await store.addFromUrl("https://youtu.be/abcdefghijk");
    expect(ok).toBe(true);
    const added = store.playlist[store.playlist.length - 1];
    expect(added?.title).toBe("Test Song");
    expect(added?.artist).toBe("Tester");
    expect(added?.youtubeId).toBe("abcdefghijk");
  });

  it("addFromUrl 網址無效時回報錯誤且不加入", async () => {
    const store = usePlayerStore();
    const before = store.playlist.length;
    const ok = await store.addFromUrl("https://vimeo.com/12345");
    expect(ok).toBe(false);
    expect(store.addError).toBeTruthy();
    expect(store.playlist.length).toBe(before);
  });

  it("清單變更會持久化,新 store 實例可還原", async () => {
    const store = usePlayerStore();
    const keptId = store.playlist[1]!.id;
    store.removeTrack(store.playlist[0]!.id);
    await nextTick(); // 等 watch flush 寫入 localStorage

    setActivePinia(createPinia());
    const restored = usePlayerStore();
    expect(restored.playlist.length).toBe(1);
    expect(restored.playlist[0]!.id).toBe(keptId);
    expect(restored.currentIndex).toBe(0);
  });

  it("localStorage 內容毀損時退回示範清單", () => {
    localStorage.setItem("retromix.playlist.v1", "not json {");
    const store = usePlayerStore();
    expect(store.playlist.length).toBe(2);
  });

  it("addFromUrl 影片不存在時回報錯誤", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) }),
    );
    const store = usePlayerStore();
    const ok = await store.addFromUrl("https://youtu.be/abcdefghijk");
    expect(ok).toBe(false);
    expect(store.addError).toBeTruthy();
  });
});
