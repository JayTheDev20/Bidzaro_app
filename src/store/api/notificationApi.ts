import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  Notification,
  PaginatedResponse,
} from '@/types';

export const notificationApi = createApi({
  reducerPath: 'notificationApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Notification'],
  endpoints: (builder) => ({
    // Get notifications
    getNotifications: builder.query<PaginatedResponse<Notification>, { page?: number; size?: number }>({
      query: (params) => ({
        url: API_ENDPOINTS.NOTIFICATIONS.LIST,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<Notification> }) => response.data,
      providesTags: ['Notification'],
    }),

    // Get unread notifications
    getUnreadNotifications: builder.query<Notification[], void>({
      query: () => API_ENDPOINTS.NOTIFICATIONS.UNREAD,
      transformResponse: (response: { data: Notification[] }) => response.data,
      providesTags: ['Notification'],
    }),

    // Get notification count
    getNotificationCount: builder.query<number, void>({
      query: () => API_ENDPOINTS.NOTIFICATIONS.COUNT,
      transformResponse: (response: { data: number }) => response.data,
      providesTags: ['Notification'],
    }),

    // Mark notification as read
    markNotificationAsRead: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.NOTIFICATIONS.MARK_READ(id),
        method: 'PATCH',
      }),
      invalidatesTags: ['Notification'],
    }),

    // Mark all notifications as read
    markAllNotificationsAsRead: builder.mutation<void, void>({
      query: () => ({
        url: API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ,
        method: 'PATCH',
      }),
      invalidatesTags: ['Notification'],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadNotificationsQuery,
  useGetNotificationCountQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
} = notificationApi;
