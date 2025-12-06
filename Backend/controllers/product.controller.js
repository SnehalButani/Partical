import {
  softDeleteProduct,
  editProduct,
  getProducts,
  getProductById,
  getCategories,
} from "../services/product.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getProductsController = asyncHandler(async (req, res) => {
  const search = req.query.search || "";
  const category = req.query.category || "";
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  const response = await getProducts({
    search,
    category,
    page,
    limit,
  });

  res
    .status(200)
    .json({
      success: true,
      message: "Products fetched successfully",
      data: response,
    });
});

export const editProductController = asyncHandler(async (req, res) => {
  const id = req.params.id;

  const updated = await editProduct(id, req.body);

  if (!updated) {
    return res.status(404).json({ message: "Product not found or deleted" });
  }

  res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: updated,
  });
});

export const softDeleteProductController = asyncHandler(async (req, res) => {
  const id = req.params.id;

  const deleted = await softDeleteProduct(id);

  if (!deleted) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({
    message: "Product soft deleted successfully",
    data: deleted,
  });
});

export const getProductByIdController = asyncHandler(async (req, res) => {
  const product = await getProductById(req.params.id);
  res.json({
    success: true,
    data: product,
  });
});

export const getCategoriesController = asyncHandler(async (req, res) => {
  const categories = await getCategories();
  res.status(200).json({ success: true, data: categories });
})