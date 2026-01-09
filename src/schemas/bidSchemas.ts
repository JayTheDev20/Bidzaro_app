import { z } from 'zod';

export const createBidRequestSchema = z.object({
  eventName: z.string().min(3, 'Event name must be at least 3 characters'),
  eventDate: z.string().min(1, 'Event date is required'),
  eventTime: z.string().min(1, 'Event time is required'),
  guestCount: z.number().min(1, 'Guest count must be at least 1'),
  venue: z.object({
    addressLine1: z.string().min(5, 'Address must be at least 5 characters'),
    addressLine2: z.string().optional(),
    city: z.string().min(2, 'City is required'),
    state: z.string().min(2, 'State is required'),
    pincode: z.string().regex(/^[0-9]{6}$/, 'Pincode must be 6 digits'),
  }),
  requirements: z.string().min(10, 'Please provide details about your requirements (min 10 characters)'),
  budgetRange: z.object({
    min: z.number().min(0),
    max: z.number().min(0),
  }).optional(),
});

export type CreateBidRequestFormData = z.infer<typeof createBidRequestSchema>;
