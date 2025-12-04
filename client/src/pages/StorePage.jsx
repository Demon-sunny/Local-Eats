import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/useCart";

export default function StorePage() {
  // ⭐ State for Reviews
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  // ⭐ User + Token (for checking logged-in user)
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // ⭐ Get store ID from URL
  const { storeId } = useParams();

  // ⭐ State for Store + Products
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);

  // ⭐ Cart hook
  const { addToCart } = useCart();

  // ⭐ Fetch store details, products, and reviews when page loads
  useEffect(() => {
    // Fetch Reviews for this store
    fetch(`/api/reviews/${storeId}`)
      .then((res) => res.json())
      .then(setReviews);

    // Fetch store details
    fetch(`/api/stores/${storeId}`)
      .then((res) => res.json())
      .then((data) => setStore(data));

    // Fetch all products from this store
    fetch(`/api/products/${storeId}`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [storeId]);

  // Show loading screen until store loads
  if (!store) return <p className="p-6">Loading...</p>;

  // ⭐ Submit Review Handler
  const submitReview = async () => {
    if (!token) return alert("Please login first");

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ storeId, rating, comment })
    });

    const data = await res.json();
    alert(data.message);

    // Reload reviews immediately
    fetch(`/api/reviews/${storeId}`)
      .then((res) => res.json())
      .then(setReviews);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">

      {/* ⭐ STORE HEADER */}
      <div className="flex gap-6 items-center mb-6">
        <img
          src={store.image}
          alt={store.name}
          className="w-32 h-32 rounded-lg object-cover shadow"
        />

        <div>
          <h1 className="text-3xl font-bold">{store.name}</h1>
          <p className="text-gray-600">{store.location}</p>
          <p className="text-gray-700">{store.category}</p>

          {/* ⭐ Store Rating */}
          <p className="text-yellow-500 font-bold mt-1">
            ⭐ {store.rating?.toFixed(1) || "No rating"}
          </p>

          <p className="mt-1 text-gray-600">{store.deliveryTime}</p>
        </div>
      </div>

      {/* ⭐ REVIEW FORM */}
      <div className="mt-6 p-4 bg-gray-100 rounded-lg">
        <h2 className="text-xl font-bold mb-2">Write a Review</h2>

        {!user ? (
          <p className="text-red-500">You must be logged in to write a review.</p>
        ) : (
          <>
            {/* ⭐ Star Rating UI */}
            <div className="flex gap-2 text-2xl mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={
                    star <= rating
                      ? "text-yellow-500 cursor-pointer"
                      : "cursor-pointer"
                  }
                  onClick={() => setRating(star)}
                >
                  ⭐
                </span>
              ))}
            </div>

            {/* ⭐ Comment Box */}
            <textarea
              className="w-full border p-3 rounded"
              placeholder="Write your comment..."
              onChange={(e) => setComment(e.target.value)}
            ></textarea>

            {/* ⭐ Submit Button */}
            <button
              className="mt-3 px-4 py-2 bg-green-600 text-white rounded"
              onClick={submitReview}
            >
              Submit Review
            </button>
          </>
        )}
      </div>

      {/* ⭐ SHOW ALL REVIEWS */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>

        {reviews.length === 0 && <p>No reviews yet. Be the first!</p>}

        <div className="grid gap-4">
          {reviews.map((r) => (
            <div key={r._id} className="bg-white p-4 shadow rounded">
              <div className="flex items-center gap-2">
                <span className="font-bold">{r.userId?.name || "User"}</span>
                <span className="text-yellow-500">
                  {"⭐".repeat(r.rating)}
                </span>
              </div>

              <p className="mt-2 text-gray-700">{r.comment}</p>

              <p className="text-sm text-gray-400">
                {new Date(r.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ⭐ MENU SECTION */}
      <h2 className="text-2xl font-semibold mt-10 mb-4">Menu</h2>

      <div className="grid gap-6">
        {products.map((item) => (
          <div
            key={item._id}
            className="p-4 bg-white rounded-lg shadow border flex gap-4"
          >
            <img
              src={item.image}
              className="w-24 h-24 rounded object-cover"
              alt={item.name}
            />

            <div>
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-gray-600">{item.category}</p>
              <p className="font-semibold mt-1">₹{item.price}</p>

              {/* ⭐ Product Rating */}
              <p className="mt-1 text-yellow-500">
                ⭐ {item.rating || "No rating"}
              </p>

              {/* ⭐ Add to Cart */}
              <button
                className="mt-2 px-3 py-1 bg-orange-600 text-white rounded"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
