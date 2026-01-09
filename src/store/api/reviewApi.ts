import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  Review,
  ReviewStats,
  CreateReviewRequest,
  UpdateReviewRequest,
  PaginatedResponse,
} from '@/types';

export const reviewApi = createApi({
  reducerPath: 'reviewApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Review'],
  endpoints: (builder) => ({
    // Create review
    createReview: builder.mutation<Review, CreateReviewRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.REVIEWS.CREATE,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Review'],
      transformResponse: (response: { data: Review }) => response.data,
    }),

    // Get reviews for vendor
    getVendorReviews: builder.query<PaginatedResponse<Review>, { vendorId: string; page?: number; size?: number }>({
      query: ({ vendorId, page, size }) => ({
        url: API_ENDPOINTS.REVIEWS.BY_VENDOR(vendorId),
        params: { page, size },
      }),
      transformResponse: (response: { data: PaginatedResponse<Review> }) => response.data,
      providesTags: (result, error, { vendorId }) => [{ type: 'Review', id: vendorId }],
    }),

    // Update review
    updateReview: builder.mutation<Review, { id: string; data: UpdateReviewRequest }>({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.REVIEWS.BY_ID(id),
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Review'],
      transformResponse: (response: { data: Review }) => response.data,
    }),

    // Delete review
    deleteReview: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.REVIEWS.BY_ID(id),
        method: 'DELETE',
      }),
      invalidatesTags: ['Review'],
    }),
  }),
});

export const {
  useCreateReviewMutation,
  useGetVendorReviewsQuery,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
