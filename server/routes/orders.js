import express from "express";
import {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
} from "../controllers/orderController.js";

import { verifyToken } from "../middleware/auth.js";
import { verifyAdmin } from "../middleware/admin.js";

const router = express.Router();

// USER ROUTES
router.post("/", verifyToken, placeOrder);
router.get("/my-orders", verifyToken, getUserOrders);

// ADMIN ROUTES
router.get("/", verifyToken, verifyAdmin, getAllOrders);
router.put("/:id", verifyToken, verifyAdmin, updateOrderStatus);

export default router;
