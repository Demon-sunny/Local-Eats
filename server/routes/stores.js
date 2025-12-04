import express from "express";
import { getStoreById } from "../controllers/storeController.js";

const router = express.Router();

router.get("/:storeId", getStoreById);

export default router;
