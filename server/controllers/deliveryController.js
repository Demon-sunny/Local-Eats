import Order from "../models/Order.js";

// Admin assigns delivery partner to an order
export const assignDeliveryPartner = async (req, res) => {
  try {
    const { partnerId } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { deliveryPartnerId: partnerId },
      { new: true }
    );

    res.json({ message: "Partner assigned", order });
  } catch {
    res.status(500).json({ error: "Assignment failed" });
  }
};

// Delivery Partner gets all orders assigned to him
export const getAssignedOrders = async (req, res) => {
  const orders = await Order.find({ deliveryPartnerId: req.user.id })
    .populate("userId", "name")
    .populate("storeId", "name");

  res.json(orders);
};
