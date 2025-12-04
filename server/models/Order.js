import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    deliveryPartnerId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  default: null
},

    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: String,
        price: Number,
        qty: Number,
        image: String
      }
    ],

    total: { type: Number, required: true },

    status: {
      type: String,
      enum: ["pending", "accepted", "preparing", "on the way", "delivered"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
