import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  Payment,
  Transaction,
  InitiatePaymentRequest,
  InitiatePaymentResponse,
  VerifyPaymentRequest,
  VerifyPaymentResponse,
  PaginatedResponse,
} from '@/types';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Payment'],
  endpoints: (builder) => ({
    // Initiate payment
    initiatePayment: builder.mutation<InitiatePaymentResponse, InitiatePaymentRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.PAYMENTS.INITIATE,
        method: 'POST',
        body: data,
      }),
      transformResponse: (response: { data: InitiatePaymentResponse }) => response.data,
    }),

    // Verify payment
    verifyPayment: builder.mutation<VerifyPaymentResponse, VerifyPaymentRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.PAYMENTS.VERIFY,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Payment'],
      transformResponse: (response: { data: VerifyPaymentResponse }) => response.data,
    }),

    // Get transactions
    getTransactions: builder.query<PaginatedResponse<Transaction>, { page?: number; size?: number }>({
      query: (params) => ({
        url: API_ENDPOINTS.PAYMENTS.TRANSACTIONS,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<Transaction> }) => response.data,
      providesTags: ['Payment'],
    }),
  }),
});

export const {
  useInitiatePaymentMutation,
  useVerifyPaymentMutation,
  useGetTransactionsQuery,
} = paymentApi;

// Aliases for backwards compatibility
export const useCreatePaymentMutation = useInitiatePaymentMutation;
