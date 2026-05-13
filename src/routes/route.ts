import type { IncomingMessage, ServerResponse } from "node:http";
import { productController } from "../controller/controller";

export const routeHandler = (req:IncomingMessage,res:ServerResponse) => {
    const url = req.url
   const method = req.method
   if(url === '/' && method === "GET"){
    //console.log("This is root route");
    res.writeHead(200,{"content-type":"application/JSON"})
    res.end(JSON.stringify({message:"server in run"}))
}
else if(url?.startsWith('/products')){
   productController(req,res);
}
else{
      res.writeHead(404,{"content-type":"application/JSON"})
    res.end(JSON.stringify({message:"server not found !!!"}))
}

}