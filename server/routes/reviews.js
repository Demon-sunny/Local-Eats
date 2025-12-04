import express from "express";
import { addReview, getReviews } from "../controllers/reviewController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/", verifyToken, addReview);
router.get("/:storeId", getReviews);

export default router;
