import { Component } from '@angular/core';

interface Message {
  text: string;
  sender: 'user' or 'assistant';
  timestamp: Date;
}

@Component({
  selector: 'app-chat-assistant',
  templateUrl: './chat-assistant.component.html',
  styleUrls: ['./chat-assistant.component.css']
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
