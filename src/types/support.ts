export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  orderId?: string;
  attachments?: string[];
  responses: TicketResponse[];
  rating?: number;
  ratingComment?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

export type TicketCategory =
  | 'ORDER_ISSUE'
  | 'PAYMENT_ISSUE'
  | 'TECHNICAL_ISSUE'
  | 'ACCOUNT_ISSUE'
  | 'FEEDBACK'
  | 'OTHER';

export interface TicketResponse {
  id: string;
  message: string;
  isStaff: boolean;
  staffName?: string;
  attachments?: string[];
  createdAt: string;
}

export interface CreateTicketRequest {
  subject: string;
  description: string;
  category: TicketCategory;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  orderId?: string;
  attachments?: string[];
}

export interface RateTicketRequest {
  rating: number;
  comment?: string;
}
