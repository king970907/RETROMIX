# Phase 5 — 同步聽歌房間規格(Sync Protocol Spec)

> 本文件是前端接線與後端 repo 開發的共同依據。
> 後端 repo:<https://github.com/king970907/RETROMIX-Server>(Go)
> 狀態:規格確認完成,尚未開工。

## 產品決策(已確認 2026-07-05)

| 決策 | 結論 |
| --- | --- |
| 播放控制權 | **MVP 只做房主 DJ 模式**(僅房主能播放/暫停/切歌/seek),但協定以 `controlMode` 設定欄位保留「開放控制」空間,未來不改訊息格式即可支援 |
| 清單編輯權 | **可設定**:`playlistMode: "host-only" \| "everyone"`,建房時選、房主可隨時改;`everyone` 為點歌模式(成員可加歌,刪歌仍限房主) |
| 房間生命週期 | **暫時房間**:最後一人離開即銷毀;聊天記錄只存在伺服器記憶體,不落 DB |
| 發現與加入 | **房號即連結**:6 碼房號(類 Kahoot)放在 URL(`/rooms/{code}`),口頭念房號或直接分享連結皆可加入,無公開大廳 |

### MVP 的重要推論:不需要資料庫

房間暫時、聊天不落地、使用者匿名 → 後端所有狀態都在記憶體(Go 的 map + mutex 或
channel-based actor),**PostgreSQL 延後**到未來需要持久房間/清單分享時再導入。
這大幅降低後端 MVP 的複雜度。

## 系統架構

```
RETROMIX(本 repo,Vue)                RETROMIX-Server(Go)
┌─────────────────────────┐           ┌──────────────────────────┐
│ UI 元件(不動)          │           │ REST:建房/查房          │
│ usePlayerStore(單機邏輯)│           │ WebSocket Hub:           │
│ useRoomStore(新增)─────┼── WS ────┼→  房間權威狀態            │
│ YouTubeEngine(不動)    │           │   訊息廣播 / 權限檢查     │
└─────────────────────────┘           │   全部 in-memory          │
                                      └──────────────────────────┘
```

- **伺服器是唯一權威**(authoritative):播放狀態以伺服器版本為準,前端只是投影。
- 每首歌的實際播放仍在**各自的前端**(YouTube IFrame),伺服器只同步「該播哪首、
  播放中與否、播到第幾秒」。

## 資料模型(伺服器 in-memory)

```go
Room {
  Code        string        // 6 碼英數,排除易混淆字元(0/O/1/I/L)
  Settings    { ControlMode: "host",           // MVP 固定 host,保留 "open"
                PlaylistMode: "host-only" | "everyone" }
  HostID      string
  Members     map[string]Member                // 上限 16 人
  Playlist    []Track                          // 與前端 Track 同構
  Playback    { TrackIndex int, IsPlaying bool,
                Position float64,              // 更新當下的秒數
                UpdatedAt int64 }              // 伺服器毫秒時間戳
}

Member { ID string, Nickname string, JoinedAt int64 }

Track  { ID, YoutubeID, Title, Artist, Thumbnail string, Duration float64 }
```

**進度的表示法**:不持續廣播進度,而是存「更新當下的秒數 + 伺服器時間戳」。
任何時刻的權威進度 = `Position + (serverNow - UpdatedAt) / 1000`(播放中時)。
只有 play / pause / seek / 切歌會更新這組值。

## REST API

| Method | Path | 用途 |
| --- | --- | --- |
| `POST` | `/api/rooms` | 建房。body:`{ nickname, playlistMode, playlist }`(playlist 為房主本地清單的複製)。回 `{ code, memberId, token }` |
| `GET` | `/api/rooms/{code}` | 加入前查房:回 `{ exists, memberCount, playlistMode }` 或 404 |

## 身分與權限模型(無帳號系統)

本專案沒有登入。身分的載體不是帳號,而是 **WebSocket 連線本身**:

- 伺服器為每條連線維護 `connection → Member` 的對應;權限檢查看的是
  「這條連線對應的 memberId 是否等於 `Room.HostID`」,**訊息內容中沒有任何
  可偽造的身分欄位**。
- **`token` 的唯一用途**:橋接「REST 建房」與「WS 連線」兩個步驟。建房時伺服器
  生成隨機 token(128-bit)記在 Room 上並回給建房者;WS `join` 帶上正確 token
  的連線成為房主,token 用完即棄。一般成員 `join` 不帶 token。
- **執法永遠在伺服器**:前端對非房主隱藏控制按鈕只是 UX;手寫 WS 訊息送
  控制指令,伺服器回 `NOT_HOST`。
- 模型的必然結果:斷線 = 身分消失(所以 MVP 無重連寬限);房主斷線只能轉移
  不能恢復;無法真正封鎖惡意使用者(重連即新身分),僅以 IP 限流緩解。
- 未來疊加帳號系統時,`join` 多帶一個憑證欄位即可,協定不需重構。

## 使用者流程

### 建房(房主)

1. `/rooms` 大廳 → 點「建立房間」→ 輸入暱稱、選點歌模式
2. `POST /api/rooms`(帶本地清單複製)→ 取得 `{ code, memberId, token }`
3. 自動導向 `/rooms/{code}`,WS `join`(帶 token)→ 成為房主
4. 房間頁顯示大字房號 +「複製連結」按鈕;房間清單與本地清單自此隔離

### 加入(成員)—— 口頭房號與分享連結殊途同歸

1. 口頭:大廳輸入房號 → 導向 `/rooms/{code}`;連結:直接點開同一 URL
2. 路由掛載時 `GET /api/rooms/{code}` 查房(404 → 顯示找不到房間)
3. 彈出暱稱輸入(預設帶隨機復古名,如 `GUEST_42`,可直接確認)
4. WS `join`(無 token)→ 收到 `joined` 快照 → 依權威狀態對齊播放進度

### 房內操作

- 房主的播放操作**也走「送 WS → 等廣播 → 套用」**,不做本地樂觀更新
  (按下到生效約一個 RTT,數十 ms,可接受)
- 成員越權指令 → `NOT_HOST`;點歌依 `playlistMode`;聊天全員可用(限流)

### 離開與收尾

- 房主離開 → 轉移給最早加入的成員(👑 移動、控制按鈕浮現)
- 最後一人離開 → 房間銷毀,房號/連結立即失效(再訪 → 404)
- 回到單機模式 → `usePlayerStore` 讀回 localStorage,本地清單原封不動

## WebSocket 協定

- 端點:`GET /ws?code={roomCode}`,連上後第一則訊息必須是 `join`。
- 訊息一律 JSON:`{ "type": string, "payload": object }`。
- 伺服器對每則廣播附帶 `serverTime`(毫秒時間戳)供對時。

### Client → Server

| type | payload | 權限 |
| --- | --- | --- |
| `join` | `{ nickname, token? }` | — |
| `play` / `pause` | `{}` | 房主(`controlMode: open` 時所有人) |
| `seek` | `{ position }` | 同上 |
| `select` | `{ trackIndex }` | 同上 |
| `playlist_add` | `{ youtubeId, title, artist, thumbnail }` | 依 `playlistMode` |
| `playlist_remove` | `{ trackId }` | 房主 |
| `settings_update` | `{ playlistMode }` | 房主 |
| `chat` | `{ text }`(≤ 500 字) | 所有人 |
| `ping` | `{ t }` | 所有人(對時用,回 `pong`) |

前端加歌流程:oEmbed 解析**仍在前端做**(沿用 `addFromUrl` 邏輯),
解析成功才送 `playlist_add` —— 伺服器不呼叫 YouTube,保持零外部依賴。

### Server → Client

| type | payload | 時機 |
| --- | --- | --- |
| `joined` | `{ memberId, isHost, room: 完整快照 }` | join 成功(僅發給本人) |
| `playback` | `{ trackIndex, isPlaying, position, updatedAt }` | 播放狀態變更(廣播) |
| `playlist` | `{ playlist, currentIndex }` | 清單變更(廣播,整包覆蓋) |
| `members` | `{ members, hostId }` | 進出房 / 房主轉移(廣播) |
| `settings` | `{ playlistMode, controlMode }` | 設定變更(廣播) |
| `chat` | `{ from, nickname, text, at }` | 聊天(廣播,含發送者) |
| `pong` | `{ t, serverTime }` | 回應 ping |
| `error` | `{ code, message }` | 見錯誤碼(僅發給本人) |

錯誤碼:`ROOM_NOT_FOUND`、`ROOM_FULL`、`NICKNAME_TAKEN`、`NOT_HOST`、
`FORBIDDEN`(權限不足)、`RATE_LIMITED`、`INVALID_MESSAGE`。

### 房間規則

- **房主離開** → 轉移給最早加入的成員(廣播 `members`);房內無人 → 房間銷毀。
- **斷線** = 離開(MVP 不做重連寬限;`.v2` 再考慮)。
- **限流**:chat 每人 1 則/秒;`playlist_add` 每人 10 首/分鐘;房間上限 16 人。
- 房號碰撞:產生時檢查重試;活躍房間數上限(如 1000)防資源耗盡。

## 時間同步與飄移校正(前端)

1. **對時**:join 後發 3 次 `ping`,以 `(收到時間 - 送出時間) / 2` 估 RTT,
   取中位數算出 `clockOffset = serverTime - localNow + RTT/2`。
2. **套用權威狀態**:收到 `playback` 時,若 `isPlaying`,目標進度 =
   `position + (localNow + clockOffset - updatedAt) / 1000`,呼叫 `player.seek(目標)`
   後接 `play`;暫停則直接 `seek(position)` + `pause`。
3. **飄移校正**:沿用現有 500ms 輪詢,`|本地進度 - 權威推算進度| > 2s` 才悄悄
   `seekTo` 校正(YouTube 載入速度因人而異,小於 2s 的差距校正比不校正更擾動)。

## 前端整合策略

核心原則:**UI 元件與 YouTubeEngine 一行不改**,變的只有狀態層。

- 新增 `src/stores/room.ts`(`useRoomStore`):WS 連線、房間狀態(members、chat、
  settings、isHost)、對時邏輯。
- **房間模式下的指令流**:UI 的播放操作改經過權限閘 —— 在房間內且非房主時,
  控制類 UI 直接隱藏/停用;房主操作則「送 WS → 等伺服器廣播 → 廣播套回
  `usePlayerStore`」,不做本地樂觀更新(單一權威,免回滾邏輯)。
  單機模式(不在房間)行為完全不變。
- 路由:`/rooms` 大廳(輸入房號 / 建房)→ `/rooms/{code}` 房間頁。
  房間頁**重用 Player 版面**,聊天面板(`ChatPanel`)位於播放清單下方,
  另加房號列與成員列表。`ChatPanel` 為 presentational 元件,單機模式下
  即掛在 Player 頁(本機訊息 + OFFLINE 提示),Phase 5 接上 WS 後同一元件直接沿用。
- 離開房間 → 斷 WS,`usePlayerStore` 回復本地 localStorage 清單。

## 開發順序

**Server(RETROMIX-Server repo)**
1. M1:房間建立/加入/銷毀 + chat 廣播(不含播放)— 協定骨架與 Hub 就位
2. M2:playback 權威狀態 + 權限檢查(DJ 模式)
3. M3:playlist 同步與 `playlistMode` 權限、限流、房主轉移

**Frontend(本 repo)**
1. F1:RoomsView 大廳 UI(建房/輸房號)+ `useRoomStore` + WS client + 聊天室(對 M1)
2. F2:playback 同步接線 + 對時/飄移校正(對 M2)
3. F3:房內清單與權限 UI、設定面板(對 M3)

## 明確不做(Phase 5 MVP)

- 帳號系統 / 登入(維持匿名 + 暱稱)
- 持久房間、聊天歷史、DB(PostgreSQL 延後)
- 公開房間大廳、房間搜尋
- 斷線重連寬限、投票切歌、成員踢除
- `controlMode: "open"` 的實作(協定已保留,`.v2` 再做)
