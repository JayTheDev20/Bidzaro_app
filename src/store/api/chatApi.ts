import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  Conversation,
  Message,
  CreateConversationRequest,
  SendMessageRequest,
  PaginatedResponse,
} from '@/types';

export const chatApi = createApi({
  reducerPath: 'chatApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Chat'],
  endpoints: (builder) => ({
    // Get conversations
    getConversations: builder.query<Conversation[], void>({
      query: () => API_ENDPOINTS.CHAT.CONVERSATIONS,
      transformResponse: (response: { data: Conversation[] }) => response.data,
      providesTags: ['Chat'],
    }),

    // Create conversation
    createConversation: builder.mutation<Conversation, CreateConversationRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.CHAT.CONVERSATIONS,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Chat'],
      transformResponse: (response: { data: Conversation }) => response.data,
    }),

    // Get conversation by ID
    getConversationById: builder.query<Conversation, string>({
      query: (id) => API_ENDPOINTS.CHAT.CONVERSATION_BY_ID(id),
      transformResponse: (response: { data: Conversation }) => response.data,
      providesTags: (result, error, id) => [{ type: 'Chat', id }],
    }),

    // Get messages
    getMessages: builder.query<PaginatedResponse<Message>, { conversationId: string; page?: number; size?: number }>({
      query: ({ conversationId, page, size }) => ({
        url: API_ENDPOINTS.CHAT.MESSAGES(conversationId),
        params: { page, size },
      }),
      transformResponse: (response: { data: PaginatedResponse<Message> }) => response.data,
      providesTags: (result, error, { conversationId }) => [{ type: 'Chat', id: conversationId }],
    }),

    // Send message
    sendMessage: builder.mutation<Message, SendMessageRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.CHAT.SEND_MESSAGE,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, { conversationId }) => [{ type: 'Chat', id: conversationId }],
      transformResponse: (response: { data: Message }) => response.data,
    }),

    // Mark conversation as read
    markConversationAsRead: builder.mutation<void, string>({
      query: (conversationId) => ({
        url: API_ENDPOINTS.CHAT.MARK_READ(conversationId),
        method: 'PATCH',
      }),
      invalidatesTags: (result, error, conversationId) => [{ type: 'Chat', id: conversationId }],
    }),

    // Delete message
    deleteMessage: builder.mutation<void, string>({
      query: (messageId) => ({
        url: API_ENDPOINTS.CHAT.DELETE_MESSAGE(messageId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Chat'],
    }),
  }),
});

export const {
  useGetConversationsQuery,
  useCreateConversationMutation,
  useGetConversationByIdQuery,
  useGetMessagesQuery,
  useSendMessageMutation,
  useMarkConversationAsReadMutation,
  useDeleteMessageMutation,
} = chatApi;
