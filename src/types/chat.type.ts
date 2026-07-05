export interface ChatMessage {
  id: string;
  /** self:自己 / peer:其他成員(Phase 5)/ system:系統訊息 */
  from: "self" | "peer" | "system";
  nickname: string;
  text: string;
  /** epoch 毫秒 */
  at: number;
}
