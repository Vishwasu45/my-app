import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Message {
  text: string;
  sender: 'assistant';
  timestamp: Date;
}

@Component({
  selector: 'app-chat-assistant',
  standalone: true,
  imports: [CommonModule, ChatAssistantComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class ChatAssistantComponent {
  messages: Message[] = [];
  userInput: string = '';

  sendMessage() {
    if (this.userInput.trim()) {
      const userMessage: Message = {
        text: this.userInput,
        sender: 'user',
        timestamp: new Date()
      };

      this.messages.push(userMessage);
      this.userInput = '';

      // Simulate a response from the assistant
      setTimeout(() => {
        const assistantMessage: Message = {
          text: 'This is a mock response from the assistant.',
          sender: 'assistant',
          timestamp: new Date()
        };
        this.messages.push(assistantMessage);
      }, 1000);
    }
  }
}
