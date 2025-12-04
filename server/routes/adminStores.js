import express from "express";
import {
  createStore,
  getAllStores,
  updateStore,
  deleteStore
} from "../controllers/adminStoreController.js";

import { verifyToken } from "../middleware/auth.js";
import { verifyAdmin } from "../middleware/admin.js";

const router = express.Router();

router.post("/", verifyToken, verifyAdmin, createStore);
router.get("/", verifyToken, verifyAdmin, getAllStores);
router.put("/:id", verifyToken, verifyAdmin, updateStore);
router.delete("/:id", verifyToken, verifyAdmin, deleteStore);

export default router;
