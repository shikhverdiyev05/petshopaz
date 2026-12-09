import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  ApiItemResponse,
  ApiListResponse,
  Category,
  Product,
  ProductListQuery,
} from "@petshop/shared";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export const petshopApi = createApi({
  reducerPath: "petshopApi",
  baseQuery: fetchBaseQuery({ baseUrl: `${API_BASE_URL}/api/v1` }),
  tagTypes: ["Product", "Category"],
  endpoints: (builder) => ({
    getProducts: builder.query<ApiListResponse<Product>, ProductListQuery | undefined>({
      query: (params) => ({ url: "/products", params }),
      providesTags: ["Product"],
    }),
    getProduct: builder.query<ApiItemResponse<Product>, string>({
      query: (slug) => `/products/${slug}`,
      providesTags: ["Product"],
    }),
    getCategories: builder.query<ApiListResponse<Category>, void>({
      query: () => "/categories",
      providesTags: ["Category"],
    }),
  }),
});

export const { useGetProductsQuery, useGetProductQuery, useGetCategoriesQuery } = petshopApi;
