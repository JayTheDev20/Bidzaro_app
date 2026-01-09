import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  LoyaltyBalance,
  LoyaltyTransaction,
  LoyaltyCalculation,
  ReferralInfo,
  ReferralStats,
  PaginatedResponse,
} from '@/types';

export const loyaltyApi = createApi({
  reducerPath: 'loyaltyApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Loyalty', 'Referral'],
  endpoints: (builder) => ({
    // Get loyalty balance
    getLoyaltyBalance: builder.query<LoyaltyBalance, void>({
      query: () => API_ENDPOINTS.LOYALTY.BALANCE,
      transformResponse: (response: { data: LoyaltyBalance }) => response.data,
      providesTags: ['Loyalty'],
    }),

    // Get loyalty transactions
    getLoyaltyTransactions: builder.query<PaginatedResponse<LoyaltyTransaction>, { page?: number; size?: number }>({
      query: (params) => ({
        url: API_ENDPOINTS.LOYALTY.TRANSACTIONS,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<LoyaltyTransaction> }) => response.data,
      providesTags: ['Loyalty'],
    }),

    // Calculate loyalty points
    calculateLoyaltyPoints: builder.query<LoyaltyCalculation, number>({
      query: (orderAmount) => ({
        url: API_ENDPOINTS.LOYALTY.CALCULATE,
        params: { orderAmount },
      }),
      transformResponse: (response: { data: LoyaltyCalculation }) => response.data,
    }),

    // Get referral code
    getReferralCode: builder.query<ReferralInfo, void>({
      query: () => API_ENDPOINTS.REFERRAL.CODE,
      transformResponse: (response: { data: ReferralInfo }) => response.data,
      providesTags: ['Referral'],
    }),

    // Get referral stats
    getReferralStats: builder.query<ReferralStats, void>({
      query: () => API_ENDPOINTS.REFERRAL.STATS,
      transformResponse: (response: { data: ReferralStats }) => response.data,
      providesTags: ['Referral'],
    }),

    // Validate referral code
    validateReferralCode: builder.query<boolean, string>({
      query: (code) => API_ENDPOINTS.REFERRAL.VALIDATE(code),
      transformResponse: (response: { data: boolean }) => response.data,
    }),
  }),
});

export const {
  useGetLoyaltyBalanceQuery,
  useGetLoyaltyTransactionsQuery,
  useCalculateLoyaltyPointsQuery,
  useLazyCalculateLoyaltyPointsQuery,
  useGetReferralCodeQuery,
  useGetReferralStatsQuery,
  useValidateReferralCodeQuery,
  useLazyValidateReferralCodeQuery,
} = loyaltyApi;

// Aliases for backwards compatibility
export const useGetLoyaltyPointsQuery = useGetLoyaltyBalanceQuery;
export const useGetReferralDetailsQuery = useGetReferralStatsQuery;
