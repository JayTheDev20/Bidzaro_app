import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  CartItem,
  CartSummary,
  GroupedCart,
  AddToCartRequest,
  UpdateCartItemRequest,
} from '@/types';

export const cartApi = createApi({
  reducerPath: 'cartApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Cart'],
  endpoints: (builder) => ({
    // Get cart
    getCart: builder.query<CartItem[], void>({
      query: () => API_ENDPOINTS.CART.GET,
      transformResponse: (response: { data: CartItem[] }) => response.data,
      providesTags: ['Cart'],
    }),

    // Get grouped cart
    getGroupedCart: builder.query<GroupedCart[], void>({
      query: () => API_ENDPOINTS.CART.GROUPED,
      transformResponse: (response: { data: GroupedCart[] }) => response.data,
      providesTags: ['Cart'],
    }),

    // Add to cart
    addToCart: builder.mutation<CartItem, AddToCartRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.CART.ITEMS,
        method: 'POST',
        params: {
          vendorItemId: data.vendorItemId,
          quantity: data.quantity,
        },
        body: data.customizations,
      }),
      invalidatesTags: ['Cart'],
      transformResponse: (response: { data: CartItem }) => response.data,
    }),

    // Update cart item
    updateCartItem: builder.mutation<CartItem, { id: string; data: UpdateCartItemRequest }>({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.CART.ITEM_BY_ID(id),
        method: 'PUT',
        params: { quantity: data.quantity },
      }),
      invalidatesTags: ['Cart'],
      transformResponse: (response: { data: CartItem }) => response.data,
    }),

    // Remove from cart
    removeFromCart: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.CART.ITEM_BY_ID(id),
        method: 'DELETE',
      }),
      invalidatesTags: ['Cart'],
    }),

    // Clear cart
    clearCart: builder.mutation<void, void>({
      query: () => ({
        url: API_ENDPOINTS.CART.CLEAR,
        method: 'DELETE',
      }),
      invalidatesTags: ['Cart'],
    }),

    // Get cart count
    getCartCount: builder.query<number, void>({
      query: () => API_ENDPOINTS.CART.COUNT,
      transformResponse: (response: { data: number }) => response.data,
      providesTags: ['Cart'],
    }),

    // Get cart total
    getCartTotal: builder.query<number, void>({
      query: () => API_ENDPOINTS.CART.TOTAL,
      transformResponse: (response: { data: number }) => response.data,
      providesTags: ['Cart'],
    }),
  }),
});

export const {
  useGetCartQuery,
  useGetGroupedCartQuery,
  useAddToCartMutation,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation,
  useGetCartCountQuery,
  useGetCartTotalQuery,
} = cartApi;
