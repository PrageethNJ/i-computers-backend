import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js";

const productRouter = express.Router()

productRouter.post("/", createProduct)
productRouter.get("/", getAllProducts)

// Endpoints that take parameters must place bellow in order to run correctly or else it conflict with something like search, while executing top to bottom

productRouter.delete("/:productId", deleteProduct)
productRouter.put("/:productId", updateProduct)
productRouter.get("/:productId", getProductById)

export default productRouter