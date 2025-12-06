import express from "express";
const router = express.Router();

import {
  getProductsController,
  getProductByIdController,
  editProductController,
  softDeleteProductController,
  getCategoriesController,
} from "../controllers/product.controller.js";

router.get("/categories", getCategoriesController); 
router.get("/:id", getProductByIdController);   
router.get("/", getProductsController);            
router.put("/:id", editProductController);
router.delete("/:id", softDeleteProductController);

export default router;
 