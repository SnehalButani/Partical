import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios"


export const getProductsAction = createAsyncThunk(
  "products/getProducts",
  async (filters: {
    search?: string;
    page?: number;
    limit?: number;
    category?: string;
  }, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();

      const addParam = (key: string, value: string | number | undefined) => {
        if (value !== undefined && value !== null && value !== "") {
          params.append(key, String(value));
        }
      };

      addParam("search", filters.search);
      addParam("page", filters.page);
      addParam("limit", filters.limit);
      addParam("category", filters.category);

      const query = params.toString() ? `?${params.toString()}` : "";

      const res = await api.get(`products${query}`);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to fetch products"
      );
    }
  }
);

export const updateProductAction = createAsyncThunk(
  "products/updateProduct",
  async ({ id, data }: {
    id: string;
    data: Record<string, any>;
  }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/products/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to update product"
      );
    }
  }
);

export const deleteProductAction = createAsyncThunk(
  "products/deleteProduct",
  async (id: string, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/products/${id}`);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to delete product"
      );
    }
  }
);

export const getProductByIdAction = createAsyncThunk(
  "products/getProductById",
  async (id: string, { rejectWithValue }) => {
    try {
      const res = await api.get(`/products/${id}`);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to delete product"
      );
    }
  }
);

export const getCategoriesAction = createAsyncThunk(
  "products/categories",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`/products/categories`);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to delete product"
      );
    }
  }
);