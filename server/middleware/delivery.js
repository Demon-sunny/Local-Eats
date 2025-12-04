export function verifyDelivery(req, res, next) {
  if (req.user.role !== "delivery") {
    return res.status(403).json({ message: "Delivery Partner Access Only" });
  }
  next();
}
