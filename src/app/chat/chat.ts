import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ChatMessage {
  id: number;
  message: string;
  sender: 'user' | 'bot';
  modelName?: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-chat',
  styleUrl: './chat.scss',
  templateUrl: './chat.html',
})
export class Chat {
  readonly history = signal<ChatMessage[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly message = signal('');

  private nextMessageId = 0;

  sendMessage(): void {
    const trimmed = this.message().trim();
    if (!trimmed || this.loading()) {
      return;
    }

    this.error.set(null);
    this.history.update((items) => [
      ...items,
      {
        id: ++this.nextMessageId,
        sender: 'user',
        message: trimmed,
      },
    ]);
    this.message.set('');
    this.loading.set(true);

    // TODO: Call chat backend service and reset loading to false when the response completes.
  }

  dismissError(): void {
    this.error.set(null);
  }
}
