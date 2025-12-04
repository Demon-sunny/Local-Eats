import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  storeId: { type: mongoose.Schema.Types.ObjectId, ref: "Store", required: true, index: true },
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true, index: true },
  image: String,
  category: String,
  rating: { type: Number, default: 4.0 },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

// useful text index for search
productSchema.index({ name: "text", description: "text", category: "text" });

export default mongoose.model("Product", productSchema);
