import Store from "../models/Store.js";

export const getStoreById = async (req, res) => {
  try {
    const store = await Store.findById(req.params.storeId);
    if (!store) return res.status(404).json({ message: "Store not found" });

    res.json(store);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch store" });
  }
};
