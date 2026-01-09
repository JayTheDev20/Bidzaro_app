import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type { User, Address } from '@/types';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User', 'Address'],
  endpoints: (builder) => ({
    // Get user profile
    getProfile: builder.query<User, void>({
      query: () => API_ENDPOINTS.USERS.PROFILE,
      transformResponse: (response: { data: User }) => response.data,
      providesTags: ['User'],
    }),

    // Update user profile
    updateProfile: builder.mutation<User, Partial<User>>({
      query: (data) => ({
        url: API_ENDPOINTS.USERS.PROFILE,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['User'],
      transformResponse: (response: { data: User }) => response.data,
    }),

    // Get addresses
    getAddresses: builder.query<Address[], void>({
      query: () => API_ENDPOINTS.USERS.ADDRESSES,
      transformResponse: (response: { data: Address[] }) => response.data,
      providesTags: ['Address'],
    }),

    // Create address
    createAddress: builder.mutation<Address, Omit<Address, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>({
      query: (data) => ({
        url: API_ENDPOINTS.USERS.ADDRESSES,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Address'],
      transformResponse: (response: { data: Address }) => response.data,
    }),

    // Update address
    updateAddress: builder.mutation<Address, { id: string; data: Partial<Address> }>({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.USERS.ADDRESS_BY_ID(id),
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Address'],
      transformResponse: (response: { data: Address }) => response.data,
    }),

    // Delete address
    deleteAddress: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.USERS.ADDRESS_BY_ID(id),
        method: 'DELETE',
      }),
      invalidatesTags: ['Address'],
    }),

    // Set default address
    setDefaultAddress: builder.mutation<Address, string>({
      query: (id) => ({
        url: API_ENDPOINTS.USERS.SET_DEFAULT_ADDRESS(id),
        method: 'PATCH',
      }),
      invalidatesTags: ['Address'],
      transformResponse: (response: { data: Address }) => response.data,
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetAddressesQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useSetDefaultAddressMutation,
} = userApi;

// Aliases for backwards compatibility
export const useAddAddressMutation = useCreateAddressMutation;
export const useGetUserAddressesQuery = useGetAddressesQuery;
