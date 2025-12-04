import mongoose from "mongoose";

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  location: { type: String, required: true, index: true },
  category: { type: String, default: "General" },
  rating: { type: Number, default: 4.0 },
  image: String,
  deliveryTime: String,
  isOpen: { type: Boolean, default: true },
  // optional: address, phone, coordinates for geolocation
  coords: {
    type: { type: String, enum: ["Point"] },
    coordinates: [Number] // [lng, lat]
  }
}, { timestamps: true });

storeSchema.index({ coords: "2dsphere" }, { sparse: true }); // if you plan to do geolocation
export default mongoose.model("Store", storeSchema);
