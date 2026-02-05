import { Router } from "express";
import { productController } from "../controller/productController.js";
import productValidation from "../middlewares/productValidation.js";


const productsRouter = Router();

productsRouter.get("/", productController.getAllProducts);
productsRouter.get("/:id", productController.getProductById);
productsRouter.post("/", productValidation, productController.createProduct);
productsRouter.put("/:id", productValidation, productController.updateProduct);
productsRouter.delete("/:id", productController.deleteProduct);

export default productsRouter;
