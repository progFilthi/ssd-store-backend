import type {Request,Response} from "express";
import {prisma} from "../lib/prisma.ts";

export const productControllers = {
    getAllProducts:async(_:Request,res:Response)=>{
        try {
            const products = await prisma.product.findMany()
            res.status(200).json({products:products})
        }
        catch (error){
            console.error("Error fetching products.", error);
            res.status(500).json({Message:"Error fetching products."});
        }
    },
    getProductById:async(req:Request,res:Response)=>{
        try {
            const {productId} = req.body
            const product = await prisma.product.findUnique({where:{id:productId}})
            res.status(200).json({product:product})
        }
        catch (error){
            console.error("Error fetching a product.", error);
            res.status(500).json({Message:"Error fetching a product."});
        }
    },
    createProduct:async(req:Request,res:Response)=>{
        try {
            const {name,quantity,price,imageUrl} = req.body;
            if(!name || !quantity || !price || !imageUrl){
                res.status(400).json({Message:"Name, quantity, price & imageUrl are required"});
            }
            const product = await prisma.product.create({
                data:{
                    name,
                    quantity,
                    price,
                    imageUrl
                }
            })
            res.status(201).json({Message:"Product created successfully.",product:product});
        }catch (error) {
            console.error("Error creating product.", error);
            res.status(500).json({Message:"Error creating product."});
        }
    },
    createManyProducts: async (req: Request, res: Response) => {
        try {
            const products = req.body; // this should be an array
            if (!Array.isArray(products) || products.length === 0) {
                return res.status(400).json({ Message: "Array of products is required" });
            }

            // validate each product
            for (const p of products) {
                if (!p.name || !p.quantity || !p.price || !p.imageUrl) {
                    return res.status(400).json({ Message: "Each product needs name, quantity, price & imageUrl" });
                }
            }

            await prisma.product.createMany({ data: products });

            res.status(201).json({ Message: "Products created successfully." });
        } catch (error) {
            console.error("Error creating products.", error);
            res.status(500).json({ Message: "Error creating products." });
        }
    },
    updateProduct:async(req:Request,res:Response)=>{
        try {
            const {productId,name,quantity,price,imageUrl} = req.body;
            if(!productId){
                return res.status(400).json({Message:"Product id not found in the request body"});
            }
            const product = await prisma.product.update({where:{id:productId},data:{
                name,quantity,price,imageUrl
                }});
            res.status(200).json({Message:"Product updated successfully.", product:product});
        }catch (error){
            console.error("Error updating product.", error);
        }
    },
    deleteProduct:async(req:Request,res:Response)=>{
        try {
            const {productId} = req.body;
            if(!productId){
                return res.status(400).json({Message:"Product id not found in the request body"});
            }
            const product = await prisma.product.delete({where:{id:productId}})
            res.status(200).json({Message:"Product deleted successfully.", product:product});
        }catch (error){
            console.error("Error deleting product.", error);
        }
    }
}