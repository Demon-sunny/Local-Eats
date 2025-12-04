import Product from "../models/Product.js";

// CREATE product for this store owner
export const createProductForStore = async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      storeId: req.user.id
    });

    res.json({ message: "Product created", product });
  } catch (err) {
    res.status(500).json({ error: "Create failed" });
  }
};

// GET all products of this store owner
export const getStoreProducts = async (req, res) => {
  const products = await Product.find({ storeId: req.user.id });
  res.json(products);
};

// UPDATE product (only if belongs to this store)
export const updateStoreProduct = async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate(
      { _id: req.params.id, storeId: req.user.id },
      req.body,
      { new: true }
    );

    if (!updated) return res.status(403).json({ message: "Not allowed" });

    res.json({ message: "Updated", updated });
  } catch {
    res.status(500).json({ error: "Update failed" });
  }
};

// DELETE product (only if belongs to this store)
export const deleteStoreProduct = async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete({
      _id: req.params.id,
      storeId: req.user.id
    });

    if (!deleted) return res.status(403).json({ message: "Not allowed" });

    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ error: "Delete failed" });
  }
};
