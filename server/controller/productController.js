import { productService } from "../services/productService.js";
import { productInputDto, productOutputDto } from "./dto/productDto.js";

export const productController = {
    async getAllProducts(req, res) {
        try {
            const products = await productService.getAllProducts();
            return res.status(200).json({ data: products });
        } catch (error) {
            return res.status(500).json({ message: `${error}` });
        }
    },
    async getProductById(req, res) {
        try {
            const product = await productService.getProductById(req.params.id);
            return res.status(200).json({ data: product });
        } catch (error) {
            return res.status(500).json({ message: `${error}` });
        }
    },
    async createProduct(req, res) {
        try {
            const product = await productService.createProduct(productInputDto(req.body));
            return res.status(200).json({ data: productOutputDto(product) });
        } catch (error) {
            return res.status(500).json({ message: `${error}` });
        }
    },
    async updateProduct(req, res) {
        try {
            const product = await productService.updateProduct(req.params.id, productInputDto(req.body));
            return res.status(200).json({ data: productOutputDto(product) });
        } catch (error) {
            return res.status(500).json({ message: `${error}` });
        }
    },
    async deleteProduct(req, res) {
        try {
            const product = await productService.deleteProduct(req.params.id);
            return res.status(200).json({ data: productOutputDto(product) });
        } catch (error) {
            return res.status(500).json({ message: `${error}` });
        }
    },
};