import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatMessage } from '../chatMessage/chatMessage.interface';
import { ChatService } from './chat.service';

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

  private chatService: ChatService = inject(ChatService);
  
  sendMessage(): void {
    const userMessage = this.message().trim();
    if (!userMessage || this.loading()) {
      return;
    }

    const newMessage: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      message: userMessage,
    };

    this.error.set(null);
    this.history.update((currentHistory) => [
      ...currentHistory,
      newMessage,
    ]);
  
    this.askLLM(newMessage);

    // TODO: Call chat backend service and reset loading to false when the response completes.
  }

  async askLLM(newMessage: ChatMessage) : Promise<void> {
    try {
      this.loading.set(true);
      this.error.set(null);


      // get resp from LLM via chat service
    } catch (error) {
      this.error.set('Failed to send message.');
    } finally {
      this.loading.set(false);
    }
  }

  dismissError(): void {
    this.error.set(null);
  }
}
