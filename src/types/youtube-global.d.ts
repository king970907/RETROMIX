// YouTube IFrame API 掛在 window 上的全域(YT namespace 型別來自 @types/youtube)
declare global {
  interface Window {
    YT?: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export {};
