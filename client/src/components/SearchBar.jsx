import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [priceFilter, setPriceFilter] = useState(""); // "", "<100", ">100"
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = {
      q,
      location,
      minPrice: priceFilter === ">100" ? 100 : 0,
      maxPrice: priceFilter === "<100" ? 100 : undefined,
      rating
    };
    onSearch(params);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-center">
      <div className="flex-1">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search for restaurants and food"
          className="w-full border rounded px-4 py-3"
        />
      </div>

      <select value={location} onChange={(e) => setLocation(e.target.value)} className="border rounded px-3 py-2">
        <option value="">All locations</option>
        <option value="Main Street">Main Street</option>
        <option value="Park Avenue">Park Avenue</option>
      </select>

      <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)} className="border rounded px-3 py-2">
        <option value="">Price</option>
        <option value="<100">Less than 100</option>
        <option value=">100">Above 100</option>
      </select>

      <select value={rating} onChange={(e) => setRating(e.target.value)} className="border rounded px-3 py-2">
        <option value="">Rating</option>
        <option value="4">4+</option>
        <option value="3">3+</option>
      </select>

      <button className="px-4 py-2 bg-orange-600 text-white rounded">Search</button>
    </form>
  );
}
