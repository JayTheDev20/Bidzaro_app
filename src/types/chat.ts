export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantImage?: string;
  participantType: 'VENDOR' | 'SUPPORT';
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  content: string;
  type: 'TEXT' | 'IMAGE' | 'FILE';
  fileUrl?: string;
  isRead: boolean;
  createdAt: string;
}

export interface CreateConversationRequest {
  participantId: string;
  participantType: 'VENDOR' | 'SUPPORT';
  initialMessage?: string;
}

export interface SendMessageRequest {
  conversationId: string;
  content: string;
  type: 'TEXT' | 'IMAGE' | 'FILE';
  fileUrl?: string;
}
