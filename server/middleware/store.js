export function verifyStoreOwner(req, res, next) {
  if (req.user.role !== "store") {
    return res.status(403).json({ message: "Store Owner access only" });
  }
  next();
}
