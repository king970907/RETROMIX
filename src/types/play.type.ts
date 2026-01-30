export interface Track {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  type?: "local" | "youtube";
  url?: string;
  thumbnail?: string;
  duration?: number;
}
