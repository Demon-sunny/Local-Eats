import Order from "../models/Order.js";

export const placeOrder = async (req, res) => {
  try {
    const { items, total } = req.body;

    const order = await Order.create({
      userId: req.user.id,
      items,
      total
    });

    res.json({ message: "Order placed", order });
  } catch (err) {
    res.status(500).json({ error: "Order failed" });
  }
};

export const getUserOrders = async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate("userId").sort({ createdAt: -1 });
  res.json(orders);
};

export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({ message: "Status updated", order });
  } catch {
    res.status(500).json({ error: "Update failed" });
  }
};
