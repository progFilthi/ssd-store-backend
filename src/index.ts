import express from "express";
import type{Request, Response} from "express";
import cors from "cors"
import {auth} from "./lib/auth.ts";
import {toNodeHandler} from "better-auth/node";


const app = express()

app.use(cors({
    origin:process.env.BETTER_AUTH_URL,
    methods:["GET", "POST"],
    credentials:true
}))

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json())


app.get("/",(_:Request,res:Response)=>{
    res.status(200).json({Message:"App is running ..."})
})

import {orderRoutes} from "./routes/order.routes.ts";
import {productRoutes} from "./routes/product.routes.ts";

app.use("/api/orders", orderRoutes)
app.use("/api/products", productRoutes)

const port = process.env.PORT || 8000

app.listen(port,()=>{
    console.log(`Listening on http://localhost:${port}`)
})