import mongoose from "mongoose";
import Store from "./models/Store.js";
import "dotenv/config";

const MONGODB_URI = "mongodb://localhost:27017/localEcommerce";

const dropIndex = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("🚀 Connected to MongoDB");

        // Drop the problematic index
        try {
            await Store.collection.dropIndex("coords_2dsphere");
            console.log("✅ Dropped coords_2dsphere index");
        } catch (err) {
            console.log("ℹ️ Index might not exist:", err.message);
        }

        mongoose.disconnect();
        console.log("🔌 Disconnected from MongoDB");
    } catch (error) {
        console.error("❌ Error:", error);
        mongoose.disconnect();
    }
};

dropIndex();
