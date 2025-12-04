import express from "express";
import {
  createProductForStore,
  getStoreProducts,
  updateStoreProduct,
  deleteStoreProduct
} from "../controllers/storeOwnerProductController.js";

import { verifyToken } from "../middleware/auth.js";
import { verifyStoreOwner } from "../middleware/store.js";

const router = express.Router();

router.post("/", verifyToken, verifyStoreOwner, createProductForStore);
router.get("/", verifyToken, verifyStoreOwner, getStoreProducts);
router.put("/:id", verifyToken, verifyStoreOwner, updateStoreProduct);
router.delete("/:id", verifyToken, verifyStoreOwner, deleteStoreProduct);

export default router;
