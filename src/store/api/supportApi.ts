import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  SupportTicket,
  CreateTicketRequest,
  RateTicketRequest,
  PaginatedResponse,
} from '@/types';

export const supportApi = createApi({
  reducerPath: 'supportApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Support'],
  endpoints: (builder) => ({
    // Create support ticket
    createTicket: builder.mutation<SupportTicket, CreateTicketRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.SUPPORT.TICKETS,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Support'],
      transformResponse: (response: { data: SupportTicket }) => response.data,
    }),

    // Get support tickets
    getTickets: builder.query<PaginatedResponse<SupportTicket>, { page?: number; size?: number }>({
      query: (params) => ({
        url: API_ENDPOINTS.SUPPORT.TICKETS,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<SupportTicket> }) => response.data,
      providesTags: ['Support'],
    }),

    // Get ticket by ID
    getTicketById: builder.query<SupportTicket, string>({
      query: (id) => API_ENDPOINTS.SUPPORT.TICKET_BY_ID(id),
      transformResponse: (response: { data: SupportTicket }) => response.data,
      providesTags: (result, error, id) => [{ type: 'Support', id }],
    }),

    // Rate ticket
    rateTicket: builder.mutation<SupportTicket, { id: string; data: RateTicketRequest }>({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.SUPPORT.RATE_TICKET(id),
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Support', id }],
      transformResponse: (response: { data: SupportTicket }) => response.data,
    }),
  }),
});

export const {
  useCreateTicketMutation,
  useGetTicketsQuery,
  useGetTicketByIdQuery,
  useRateTicketMutation,
} = supportApi;

// Aliases for backwards compatibility
export const useCreateSupportTicketMutation = useCreateTicketMutation;
export const useGetSupportTicketsQuery = useGetTicketsQuery;
