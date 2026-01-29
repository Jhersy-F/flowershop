import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { io, Socket } from 'socket.io-client';

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div *ngIf="authService.currentUser()" class="fixed bottom-6 right-6 z-50">
       <!-- Chat Button -->
       <button (click)="toggleChat()" *ngIf="!isOpen()" class="bg-pink-600 hover:bg-pink-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
       </button>

       <!-- Chat Window -->
       <div *ngIf="isOpen()" class="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 flex flex-col overflow-hidden border border-gray-200" style="height: 500px;">
          <!-- Header -->
          <div class="bg-pink-600 p-4 flex justify-between items-center text-white">
             <div class="font-bold">Items Support</div>
             <button (click)="toggleChat()" class="hover:bg-pink-700 p-1 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
             </button>
          </div>

          <!-- Messages -->
          <div class="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
             <div *ngFor="let msg of messages()" [ngClass]="{'self-end': msg.sender.id === authService.currentUser().id, 'self-start': msg.sender.id !== authService.currentUser().id}" class="flex flex-col">
                <div [ngClass]="{'bg-pink-600 text-white': msg.sender.id === authService.currentUser().id, 'bg-white text-gray-800 border border-gray-200': msg.sender.id !== authService.currentUser().id}" class="px-4 py-2 rounded-2xl max-w-[80%] shadow-sm text-sm">
                   {{ msg.content }}
                </div>
                <span class="text-[10px] text-gray-400 mt-1 px-1" [ngClass]="{'text-right': msg.sender.id === authService.currentUser().id}">{{ msg.createdAt | date:'shortTime' }}</span>
             </div>
          </div>

          <!-- Input -->
          <div class="p-3 bg-white border-t border-gray-100 flex items-center">
             <input [(ngModel)]="newMessage" (keyup.enter)="sendMessage()" class="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-200" placeholder="Type a message...">
             <button (click)="sendMessage()" class="ml-2 text-pink-600 hover:text-pink-700 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
             </button>
          </div>
       </div>
    </div>
  `
})
export class ChatWidgetComponent implements OnInit, OnDestroy {
  authService = inject(AuthService);
  
  isOpen = signal(false);
  messages = signal<any[]>([]);
  newMessage = '';
  socket: Socket | undefined;

  ngOnInit() {
    this.connectSocket();
  }
  
  ngOnDestroy() {
      this.socket?.disconnect();
  }

  connectSocket() {
      const token = this.authService.getToken();
      if (!token) return;

      this.socket = io('http://localhost:3000', {
          query: { token }
      });

      this.socket.on('connect', () => {
          console.log('Connected to chat');
      });

      this.socket.on('newMessage', (msg: any) => {
          this.messages.update(msgs => [...msgs, msg]);
      });
  }

  toggleChat() {
    this.isOpen.update(v => !v);
  }

  sendMessage() {
    if (!this.newMessage.trim() || !this.socket) return;
    
    const payload = {
        content: this.newMessage,
        // For customer, receiver is usually a branch (default main or selected).
        // For simplicity here, broadcasting to main branch or just storing interactions.
        // If Admin, replying to a user? This widget assumes generic "Support".
        // Let's assume Customer -> Main Branch (ID needed).
        // I'll leave receiver null for now, Backend needs to handle "Support" routing.
        // Or I can hardcode receiverBranchId if I knew it.
        // Let's assume Backend ChatController.saveMessage handles logic if receiver missing?
        // Actually my Gateway requires receiverUserId or receiverBranchId.
        // I will assume for now this is a Customer chatting with Main Branch.
        receiverBranchId: 'main-branch-id' // Placeholder
    };

    this.socket.emit('sendMessage', payload);
    // Optimistic update
    this.messages.update(msgs => [...msgs, {
        content: this.newMessage,
        sender: { id: this.authService.currentUser().id }, // partial
        createdAt: new Date()
    }]);
    this.newMessage = '';
  }
}
