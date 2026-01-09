import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  Order,
  CreateOrderRequest,
  UpdateOrderStatusRequest,
  PaginatedResponse,
} from '@/types';

export const orderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Order'],
  endpoints: (builder) => ({
    // Create order
    createOrder: builder.mutation<Order, CreateOrderRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.ORDERS.CREATE,
        method: 'POST',
        params: { bidRequestId: data.bidRequestId },
      }),
      invalidatesTags: ['Order'],
      transformResponse: (response: { data: Order }) => response.data,
    }),

    // Get orders
    getOrders: builder.query<PaginatedResponse<Order>, { page?: number; size?: number }>({
      query: (params) => ({
        url: API_ENDPOINTS.ORDERS.LIST,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<Order> }) => response.data,
      providesTags: ['Order'],
    }),

    // Get order by ID
    getOrderById: builder.query<Order, string>({
      query: (id) => API_ENDPOINTS.ORDERS.BY_ID(id),
      transformResponse: (response: { data: Order }) => response.data,
      providesTags: (result, error, id) => [{ type: 'Order', id }],
    }),

    // Update order status
    updateOrderStatus: builder.mutation<Order, { id: string; data: UpdateOrderStatusRequest }>({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.ORDERS.UPDATE_STATUS(id),
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Order', id }],
      transformResponse: (response: { data: Order }) => response.data,
    }),

    // Cancel order
    cancelOrder: builder.mutation<Order, { id: string; reason?: string }>({
      query: ({ id, reason }) => ({
        url: API_ENDPOINTS.ORDERS.CANCEL(id),
        method: 'POST',
        body: { reason },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Order', id }],
      transformResponse: (response: { data: Order }) => response.data,
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useCancelOrderMutation,
} = orderApi;
