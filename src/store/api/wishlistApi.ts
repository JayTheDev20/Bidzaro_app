import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type { WishlistItem, WishlistSummary } from '@/types';

export const wishlistApi = createApi({
  reducerPath: 'wishlistApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Wishlist'],
  endpoints: (builder) => ({
    // Get wishlist
    getWishlist: builder.query<WishlistItem[], void>({
      query: () => API_ENDPOINTS.WISHLIST.GET,
      transformResponse: (response: { data: WishlistItem[] }) => response.data,
      providesTags: ['Wishlist'],
    }),

    // Add to wishlist
    addToWishlist: builder.mutation<WishlistItem, string>({
      query: (vendorItemId) => ({
        url: API_ENDPOINTS.WISHLIST.ITEMS,
        method: 'POST',
        params: { vendorItemId },
      }),
      invalidatesTags: ['Wishlist'],
      transformResponse: (response: { data: WishlistItem }) => response.data,
    }),

    // Remove from wishlist
    removeFromWishlist: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.WISHLIST.ITEM_BY_ID(id),
        method: 'DELETE',
      }),
      invalidatesTags: ['Wishlist'],
    }),

    // Clear wishlist
    clearWishlist: builder.mutation<void, void>({
      query: () => ({
        url: API_ENDPOINTS.WISHLIST.CLEAR,
        method: 'DELETE',
      }),
      invalidatesTags: ['Wishlist'],
    }),

    // Get wishlist count
    getWishlistCount: builder.query<number, void>({
      query: () => API_ENDPOINTS.WISHLIST.COUNT,
      transformResponse: (response: { data: number }) => response.data,
      providesTags: ['Wishlist'],
    }),

    // Check if item is in wishlist
    checkWishlistItem: builder.query<boolean, string>({
      query: (vendorItemId) => API_ENDPOINTS.WISHLIST.CHECK(vendorItemId),
      transformResponse: (response: { data: boolean }) => response.data,
    }),
  }),
});

export const {
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useClearWishlistMutation,
  useGetWishlistCountQuery,
  useCheckWishlistItemQuery,
  useLazyCheckWishlistItemQuery,
} = wishlistApi;
