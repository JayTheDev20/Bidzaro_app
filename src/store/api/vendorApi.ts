import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  Vendor,
  VendorSearchParams,
  PaginatedResponse,
} from '@/types';

export const vendorApi = createApi({
  reducerPath: 'vendorApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Vendor'],
  endpoints: (builder) => ({
    // Get vendors list
    getVendors: builder.query<PaginatedResponse<Vendor>, { page?: number; size?: number }>({
      query: (params) => ({
        url: API_ENDPOINTS.VENDORS.LIST,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<Vendor> }) => response.data,
      providesTags: ['Vendor'],
    }),

    // Get vendor by ID
    getVendorById: builder.query<Vendor, string>({
      query: (id) => API_ENDPOINTS.VENDORS.BY_ID(id),
      transformResponse: (response: { data: Vendor }) => response.data,
      providesTags: (result, error, id) => [{ type: 'Vendor', id }],
    }),

    // Search vendors
    searchVendors: builder.query<PaginatedResponse<Vendor>, VendorSearchParams>({
      query: (params) => ({
        url: API_ENDPOINTS.VENDORS.SEARCH,
        params,
      }),
      transformResponse: (response: { data: PaginatedResponse<Vendor> }) => response.data,
      providesTags: ['Vendor'],
    }),
  }),
});

export const {
  useGetVendorsQuery,
  useGetVendorByIdQuery,
  useSearchVendorsQuery,
  useLazySearchVendorsQuery,
} = vendorApi;
