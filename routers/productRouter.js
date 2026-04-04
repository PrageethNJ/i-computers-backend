import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js";

// Create a router instance to define product-related routes
const productRouter = express.Router();

// Static Routes - fixed paths (no variables)
productRouter.post("/", createProduct);
productRouter.get("/", getAllProducts);

// Dynamic Routes - Routes with parameters (e.g., :productId)
// Must be defined AFTER static routes. Express matches routes from top to bottom, so placing dynamic routes above can cause conflicts (e.g., "/search" being treated as a productId).

productRouter.delete("/:productId", deleteProduct);
productRouter.put("/:productId", updateProduct);
productRouter.get("/:productId", getProductById);

export default productRouter;

// An endpoint is a URL + HTTP method that your server listens to.