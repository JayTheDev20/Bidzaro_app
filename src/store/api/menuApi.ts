import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import { API_ENDPOINTS } from '@/constants';
import type {
  MenuItem,
  Category,
  VendorItem,
  MenuListParams,
  PaginatedResponse,
} from '@/types';

export const menuApi = createApi({
  reducerPath: 'menuApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Menu'],
  endpoints: (builder) => ({
    // Get categories
    getCategories: builder.query<Category[], void>({
      query: () => API_ENDPOINTS.MENU.CATEGORIES,
      transformResponse: (response: { data: Category[] }) => response.data,
      providesTags: ['Menu'],
    }),

    // Get menu items with filters
    getMenuItems: builder.query<PaginatedResponse<MenuItem>, MenuListParams>({
      query: (params) => ({
        url: API_ENDPOINTS.MENU.ITEMS,
        params: {
          page: params.page || 0,
          size: params.size || 20,
          ...params.filters,
        },
      }),
      transformResponse: (response: { data: PaginatedResponse<MenuItem> }) => response.data,
      providesTags: ['Menu'],
    }),

    // Get vendor items
    getVendorItems: builder.query<VendorItem[], { vendorId: string }>({
      query: ({ vendorId }) => ({
        url: API_ENDPOINTS.MENU.VENDOR_ITEMS,
        params: { vendorId },
      }),
      transformResponse: (response: { data: VendorItem[] }) => response.data,
      providesTags: ['Menu'],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetMenuItemsQuery,
  useLazyGetMenuItemsQuery,
  useGetVendorItemsQuery,
  useLazyGetVendorItemsQuery,
} = menuApi;
