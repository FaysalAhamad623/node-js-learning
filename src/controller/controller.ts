import type { IncomingMessage, ServerResponse } from "node:http";
import { readProduct } from "../service/product.service";

export const productController = (req:IncomingMessage,res:ServerResponse) => {
     
     const url = req.url
   const method = req.method
   if(url === "/products" && method === "GET")
    
    {
        // const product = {
        //     id:1,
        //     name:"product-1"
        // }
       const product =  readProduct();
     res.writeHead(200,{"content-type":"application/JSON"})
    res.end(JSON.stringify({message:"products retrived successfully",data:{product}}))
   }
   
}