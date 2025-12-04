import Store from "../models/Store.js";

// CREATE Store
export const createStore = async (req, res) => {
  try {
    const store = await Store.create(req.body);
    res.json({ message: "Store created", store });
  } catch (err) {
    res.status(500).json({ error: "Error creating store" });
  }
};

// GET all stores
export const getAllStores = async (req, res) => {
  const stores = await Store.find();
  res.json(stores);
};

// UPDATE store
export const updateStore = async (req, res) => {
  try {
    const store = await Store.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Store updated", store });
  } catch (err) {
    res.status(500).json({ error: "Error updating" });
  }
};

// DELETE store
export const deleteStore = async (req, res) => {
  try {
    await Store.findByIdAndDelete(req.params.id);
    res.json({ message: "Store deleted" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
};
