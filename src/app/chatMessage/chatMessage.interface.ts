export interface ChatMessage {
  id: number;
  message: string;
  sender: 'user' | 'bot';
  modelName?: string;
}