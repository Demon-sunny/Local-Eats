import express from "express";
import { assignDeliveryPartner, getAssignedOrders } from "../controllers/deliveryController.js";
import { verifyToken } from "../middleware/auth.js";
import { verifyAdmin } from "../middleware/admin.js";
import { verifyDelivery } from "../middleware/delivery.js";

const router = express.Router();

// Admin assigns a partner to an order
router.put("/assign/:id", verifyToken, verifyAdmin, assignDeliveryPartner);

// Delivery partner gets his orders
router.get("/my-orders", verifyToken, verifyDelivery, getAssignedOrders);

export default router;
