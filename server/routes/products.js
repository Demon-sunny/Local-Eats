import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET /api/products/:storeId - Get all products for a specific store
router.get("/:storeId", async (req, res) => {
    try {
        const { storeId } = req.params;
        const products = await Product.find({ storeId, isAvailable: true });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error });
    }
});

export default router;
