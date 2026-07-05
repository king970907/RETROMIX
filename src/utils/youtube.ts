const ID_RE = /^[\w-]{11}$/;

/** 從各種 YouTube 網址(watch / youtu.be / shorts / embed / live)或裸 ID 解析出影片 ID */
export function extractYouTubeId(input: string): string | null {
  const raw = input.trim();
  if (ID_RE.test(raw)) return raw;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m)\./, "");
  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0] ?? "";
    return ID_RE.test(id) ? id : null;
  }
  if (host === "youtube.com" || host === "music.youtube.com") {
    const v = url.searchParams.get("v");
    if (v && ID_RE.test(v)) return v;
    const m = url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/);
    if (m?.[1]) return m[1];
  }
  return null;
}

export function thumbnailUrl(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export interface YouTubeTrackInfo {
  title: string;
  author: string;
}

/** 以 oEmbed(免 API key)取得影片標題與頻道名;找不到或網路失敗回 null */
export async function fetchTrackInfo(
  id: string,
): Promise<YouTubeTrackInfo | null> {
  const watchUrl = `https://www.youtube.com/watch?v=${id}`;
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`,
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { title?: string; author_name?: string };
    return {
      title: data.title ?? "UNKNOWN TITLE",
      author: data.author_name ?? "UNKNOWN",
    };
  } catch {
    return null;
  }
}
