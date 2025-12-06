import { createSlice } from "@reduxjs/toolkit";
import { deleteProductAction, getCategoriesAction, getProductByIdAction, getProductsAction, updateProductAction } from "../action/product.action";

interface ProductsState {
    products: any;
    product: any;
    categories: any;
    loading: string | null;
    message: string | null;
}

const initialState: ProductsState = {
    products: [],
    product: {},
    categories: [],
    loading: null,
    message: null,
};

const productsSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        clearMessage(state) {
            state.message = null;
        },
    },

    extraReducers: (builder) => {
        builder.addCase(getProductsAction.pending, (state) => {
            state.loading = 'get-products';
        })
        builder.addCase(getProductsAction.fulfilled, (state, action) => {
            state.loading = "";
            state.products = action.payload.data || [];
        })
        builder.addCase(getProductsAction.rejected, (state, action) => {
            state.loading = "";
            state.message = action.payload as string;
        })

        builder.addCase(updateProductAction.pending, (state) => {
            state.loading = "update-product";
        })
        builder.addCase(updateProductAction.fulfilled, (state, action) => {
            state.loading = "";
            state.message = action.payload.message || "Product updated";
        })
        builder.addCase(updateProductAction.rejected, (state, action) => {
            state.loading = "";
            state.message = action.payload as string;
        });


        builder.addCase(deleteProductAction.pending, (state) => {
            state.loading = "delete-product";
        })
        builder.addCase(deleteProductAction.fulfilled, (state, action) => {
            state.loading = "";
            state.message = action.payload.message || "Product deleted";
        })
        builder.addCase(deleteProductAction.rejected, (state, action) => {
            state.loading = "";
            state.message = action.payload as string;
        })

        builder.addCase(getProductByIdAction.pending, (state) => {
            state.loading = "get-productById";
        })
        builder.addCase(getProductByIdAction.fulfilled, (state, action) => {
            state.loading = "";
            state.product = action.payload.data || {};
        })
        builder.addCase(getProductByIdAction.rejected, (state, action) => {
            state.loading = "";
            state.message = action.payload as string;
        })

        builder.addCase(getCategoriesAction.pending, (state) => {
            state.loading = "get-categories";
        })
        builder.addCase(getCategoriesAction.fulfilled, (state, action) => {
            state.loading = "";
            state.categories = action.payload.data || {};
        })
        builder.addCase(getCategoriesAction.rejected, (state, action) => {
            state.loading = "";
            state.message = action.payload as string;
        })

    },
});

export const { clearMessage } = productsSlice.actions;
export default productsSlice.reducer;
