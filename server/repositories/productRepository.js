import { db } from "../utils/db.js";

export const productRepository = {
    async findAll(query) {
        try {
            const products = db.collection("products").find(query).limit(10).toArray();
            return products;
        } catch (error) {
            throw error;
        }
    },
    async findById(id) {
        try {
            const product = db.collection("products").findOne({ _id: new ObjectId(id) });
            return product;
        } catch (error) {
            throw error;
        }
    },
    async create(productData) {
        try {
            const newProductData = { ...productData, created_at: new Date() };
            const result = await db.collection("products").insertOne(newProductData);
            return {
                message: `Product Id ${result.insertedId} has been created successfully`,
            };
        } catch (error) {
            return error;
        }
    },
    async update(id, productData) {
        try {
            const newProductData = { ...productData, modified_at: new Date() };
            const result = await db.collection("products").updateOne({ _id: new ObjectId(id) }, { $set: newProductData });
            return {
                message: `Product record ${id} has been updated successfully`,
            };
        } catch (error) {
            return error;
        }
    },
    async delete(id) {
        try {
            const result = await db.collection("products").deleteOne({ _id: new ObjectId(id) });
            return {
                message: `Product record ${id} has been deleted successfully`,
            };
        } catch (error) {
            return error;
        }
    },
}