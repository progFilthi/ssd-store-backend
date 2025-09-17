import {Router} from "express";
import {orderControllers} from "../controllers/order.controllers.ts";


export const orderRoutes = Router()


orderRoutes.get("/",orderControllers.getAllOrders)
orderRoutes.post("/",orderControllers.createOrder)