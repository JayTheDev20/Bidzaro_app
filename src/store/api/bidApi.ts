import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  BidRequest,
  VendorBid,
  CreateBidRequestRequest,
  PaginatedResponse,
} from '@/types';

export const bidApi = createApi({
  reducerPath: 'bidApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Bid'],
  endpoints: (builder) => ({
    // Create bid request
    createBidRequest: builder.mutation<BidRequest, CreateBidRequestRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.BIDS.REQUESTS,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Bid'],
      transformResponse: (response: { data: BidRequest }) => response.data,
    }),

    // Get bid requests
    getBidRequests: builder.query<PaginatedResponse<BidRequest>, { page?: number; size?: number }>({
      query: (params) => ({
        url: API_ENDPOINTS.BIDS.REQUESTS,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<BidRequest> }) => response.data,
      providesTags: ['Bid'],
    }),

    // Get bid request by ID
    getBidRequestById: builder.query<BidRequest, string>({
      query: (id) => API_ENDPOINTS.BIDS.REQUEST_BY_ID(id),
      transformResponse: (response: { data: BidRequest }) => response.data,
      providesTags: (result, error, id) => [{ type: 'Bid', id }],
    }),

    // Get bids for request
    getBidsForRequest: builder.query<VendorBid[], string>({
      query: (bidRequestId) => API_ENDPOINTS.BIDS.BIDS_FOR_REQUEST(bidRequestId),
      transformResponse: (response: { data: VendorBid[] }) => response.data,
      providesTags: (result, error, bidRequestId) => [{ type: 'Bid', id: bidRequestId }],
    }),

    // Accept bid
    acceptBid: builder.mutation<BidRequest, string>({
      query: (bidId) => ({
        url: API_ENDPOINTS.BIDS.ACCEPT_BID(bidId),
        method: 'POST',
      }),
      invalidatesTags: ['Bid'],
      transformResponse: (response: { data: BidRequest }) => response.data,
    }),

    // Cancel bid request
    cancelBidRequest: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.BIDS.REQUEST_BY_ID(id),
        method: 'DELETE',
      }),
      invalidatesTags: ['Bid'],
    }),

    // Accept proposal (alias for acceptBid)
    acceptProposal: builder.mutation<BidRequest, string>({
      query: (bidId) => ({
        url: API_ENDPOINTS.BIDS.ACCEPT_BID(bidId),
        method: 'POST',
      }),
      invalidatesTags: ['Bid'],
      transformResponse: (response: { data: BidRequest }) => response.data,
    }),
  }),
});

export const {
  useCreateBidRequestMutation,
  useGetBidRequestsQuery,
  useGetBidRequestByIdQuery,
  useGetBidsForRequestQuery,
  useAcceptBidMutation,
  useCancelBidRequestMutation,
  useAcceptProposalMutation,
} = bidApi;
