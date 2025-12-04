// ------------------------------
// ⭐ 1. Load Environment Variables
// ------------------------------
import "dotenv/config";

// ------------------------------
// ⭐ 2. Imports
// ------------------------------
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import http from "http";               // Needed for Socket.IO
import { Server } from "socket.io";    // Socket.IO server

// ------------------------------
// ⭐ 3. Initialize App
// ------------------------------
const app = express();
app.use(cors());
app.use(express.json());

// ------------------------------
// ⭐ 4. Connect to MongoDB
// ------------------------------
mongoose
  .connect("mongodb://localhost:27017/localEcommerce")
  .then(() => console.log("🚀 MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ------------------------------
// ⭐ 5. Import Routes
// ------------------------------
import searchRoutes from "./routes/search.js";
import storeRoutes from "./routes/stores.js";
import authRoutes from "./routes/auth.js";
import adminStores from "./routes/adminStores.js";
import adminProducts from "./routes/adminProducts.js";
import orderRoutes from "./routes/orders.js";
import paymentRoutes from "./routes/payment.js";
import storeProductRoutes from "./routes/storeProducts.js";
import reviewRoutes from "./routes/reviews.js";
import deliveryRoutes from "./routes/delivery.js";
import productRoutes from "./routes/products.js";
import { verifyToken } from "./middleware/auth.js";

// ------------------------------
// ⭐ 6. Register Routes
// ------------------------------
app.use("/api/search", searchRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin/stores", adminStores);
app.use("/api/admin/products", adminProducts);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/store/products", storeProductRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/delivery", deliveryRoutes);
app.use("/api/products", productRoutes);

// Test secure route
app.get("/api/secure", verifyToken, (req, res) => {
  res.json({ message: "You are authorized!", user: req.user });
});

// ------------------------------
// ⭐ 7. Create HTTP Server (Required for Socket.IO)
// ------------------------------
const server = http.createServer(app);

// ------------------------------
// ⭐ 8. Setup Socket.IO
// ------------------------------
const io = new Server(server, {
  cors: {
    origin: "*",    // allow frontend
  },
});

// Handle socket connection
io.on("connection", (socket) => {
  console.log("🚚 Delivery Partner Connected:", socket.id);

  // Receive live location from delivery boy

  socket.on("deliveryLocation", (data) => {
    // Broadcast to all customers
    io.emit("locationUpdate", data);
  });
  socket.on("orderStatusUpdate", (data) => {
    io.emit("orderStatusChanged", data);
  });
});

// ------------------------------
// ⭐ 9. Start Server
// ------------------------------
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
