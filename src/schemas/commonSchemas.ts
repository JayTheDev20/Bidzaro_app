import { z } from 'zod';

export const reviewSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5),
  comment: z.string().min(10, 'Please write at least 10 characters').optional(),
});

export const supportTicketSchema = z.object({
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  category: z.enum(['ORDER_ISSUE', 'PAYMENT_ISSUE', 'TECHNICAL_ISSUE', 'ACCOUNT_ISSUE', 'FEEDBACK', 'OTHER']),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']),
});

export type ReviewFormData = z.infer<typeof reviewSchema>;
export type SupportTicketFormData = z.infer<typeof supportTicketSchema>;
