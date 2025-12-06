import { useDispatch, useSelector } from "react-redux";
import { getProductsAction, updateProductAction, deleteProductAction, getProductByIdAction, getCategoriesAction } from "../store/action/product.action";
import type { AppDispatch, RootState } from "@/store";

const useProduct = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, message, products, product, categories } = useSelector(
    (state: RootState) => state.product
  );

  const getProducts = (filters: { page?: number; search?: string; limit?: number; category?: string } = {}) => dispatch(getProductsAction(filters));
  const deleteProduct = (id: string) => dispatch(deleteProductAction(id));
  const editProduct = (id: string, data: any) => dispatch(updateProductAction({ id, data }));
  const getProductById = (id: string) => dispatch(getProductByIdAction(id));
  const getCategories = () => dispatch(getCategoriesAction());

  return {
    loading,
    message,
    products,
    product,
    categories,
    getProducts,
    getCategories,
    getProductById,
    deleteProduct,
    editProduct
  };
};

export default useProduct;
