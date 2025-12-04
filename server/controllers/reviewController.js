import Review from "../models/Review.js";
import Store from "../models/Store.js";

// Add Review
export const addReview = async (req, res) => {
  try {
    const { rating, comment, storeId } = req.body;

    // Prevent duplicate review per user per store
    const existing = await Review.findOne({ storeId, userId: req.user.id });

    if (existing) {
      return res.status(400).json({ message: "You already reviewed this store" });
    }

    const review = await Review.create({
      rating,
      comment,
      storeId,
      userId: req.user.id
    });

    // Update store average rating
    const reviews = await Review.find({ storeId });
    const avg = reviews.reduce((a, b) => a + b.rating, 0) / reviews.length;

    await Store.findByIdAndUpdate(storeId, { rating: avg });

    res.json({ message: "Review added", review });
  } catch (err) {
    res.status(500).json({ error: "Failed to add review" });
  }
};

// Get reviews for a store
export const getReviews = async (req, res) => {
  const reviews = await Review.find({ storeId: req.params.storeId })
    .populate("userId", "name")
    .sort({ createdAt: -1 });

  res.json(reviews);
};
