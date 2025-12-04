import express from "express";
import {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct
} from "../controllers/adminProductController.js";

import { verifyToken } from "../middleware/auth.js";
import { verifyAdmin } from "../middleware/admin.js";

const router = express.Router();

router.post("/", verifyToken, verifyAdmin, createProduct);
router.get("/", verifyToken, verifyAdmin, getAllProducts);
router.put("/:id", verifyToken, verifyAdmin, updateProduct);
router.delete("/:id", verifyToken, verifyAdmin, deleteProduct);

export default router;
