import { productRepository } from "../repositories/productRepository.js";

export const productService = {
    async getAllProducts(name, category) {
        try {
            const products = await productRepository.findAll({ name, category });
            return products;
        } catch (error) {
            return error;
        }
    },
    async getProductById(id) {
        try {
            const product = await productRepository.findById(id);
            return product;
        } catch (error) {
            return error;
        }
    },
    async createProduct(productData) {
        try {
            const newProductData = { ...productData, created_at: new Date() };
            const result = await productRepository.create(newProductData);
            return result;
        } catch (error) {
            return error;
        }
    },
    async updateProduct(id, productData) {
        try {
            const result = await productRepository.update(id, productData);
            return result;
        } catch (error) {
            return error;
        }
    },
    async deleteProduct(id) {
        try {
            const result = await productRepository.delete(id);
            return result;
        } catch (error) {
            return error;
        }
    },
}