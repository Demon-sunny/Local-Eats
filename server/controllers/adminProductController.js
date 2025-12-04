import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json({ message: "Product created", product });
  } catch (err) {
    res.status(500).json({ error: "Create failed" });
  }
};

export const getAllProducts = async (req, res) => {
  const products = await Product.find().populate("storeId");
  res.json(products);
};

export const updateProduct = async (req, res) => {
  try {
    const p = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Updated", p });
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
};
