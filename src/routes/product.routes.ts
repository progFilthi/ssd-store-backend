import {Router} from "express";
import {productControllers} from "../controllers/product.controller.ts";


export const productRoutes = Router()


productRoutes.get("/",productControllers.getAllProducts)
productRoutes.get("/:productId",productControllers.getProductById)
productRoutes.post("/",productControllers.createProduct)
productRoutes.post("/bulk",productControllers.createManyProducts)
productRoutes.put("/:productId",productControllers.updateProduct)
productRoutes.delete("/:productId",productControllers.deleteProduct)