import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CuisineSlider from "../components/CuisineSlider";

export default function Search() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => {
    return JSON.parse(localStorage.getItem("recentSearches")) || [];
  });

  // Auto-search when category parameter is present
  useEffect(() => {
    const category = searchParams.get("category");
    if (category) {
      setQuery(category);
      performSearch(category);
    }
  }, [searchParams]);

  // Extracted search logic
  const performSearch = async (searchQuery) => {
    if (!searchQuery.trim() && !location.trim()) return;

    setLoading(true);

    // Save recent search
    if (searchQuery.trim()) {
      let updated = [searchQuery, ...recentSearches];
      updated = [...new Set(updated)]; // remove duplicates
      updated = updated.slice(0, 5); // limit to 5 items

      setRecentSearches(updated);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
    }

    // Call backend API with location parameter
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery);
    if (location.trim()) params.set("location", location);

    const res = await fetch(`/api/search?${params.toString()}`);
    const data = await res.json();

    setResults(data);
    setLoading(false);
  };


  // ⭐ Search function
  const handleSearch = async (e) => {
    e.preventDefault();
    performSearch(query);
  };

  // ⭐ Filter by price
  const applyFilter = async (type) => {
    let minPrice = 0;
    let maxPrice = 999999;

    if (type === "<100") maxPrice = 100;
    if (type === ">100") minPrice = 100;

    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query);
    if (location.trim()) params.set("location", location);
    params.set("minPrice", minPrice);
    params.set("maxPrice", maxPrice);

    const res = await fetch(`/api/search?${params.toString()}`);
    const data = await res.json();

    setResults(data);
  };

  // ⭐ Filter by rating
  const applyRatingFilter = async (minRating) => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query);
    if (location.trim()) params.set("location", location);
    params.set("rating", minRating);

    const res = await fetch(`/api/search?${params.toString()}`);
    const data = await res.json();
    setResults(data);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">

      {/* Location Selector */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Select Location</label>
        <select
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
            // Auto-search when location changes
            if (e.target.value) {
              performSearch(query);
            }
          }}
          className="w-full p-3 border border-gray-300 rounded-xl shadow-sm text-lg"
        >
          <option value="">All Locations</option>
          <option value="BH-1">BH-1</option>
          <option value="34block">34block</option>
          <option value="Unimall">Unimall</option>
          <option value="Hospital">Hospital</option>
        </select>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex items-center gap-3 mb-8">
        <input
          type="text"
          placeholder="Search for restaurants and food"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-xl shadow-sm text-lg"
        />

        <button
          type="submit"
          className="p-4 bg-orange-600 text-white rounded-xl shadow"
        >
          🔍
        </button>
      </form>

      {/* ⭐ Recently Searched */}
      {recentSearches.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Recently Searched</h3>

          <div className="flex gap-3 flex-wrap">
            {recentSearches.map((item, index) => (
              <button
                key={index}
                onClick={async () => {
                  setQuery(item);
                  const params = new URLSearchParams();
                  params.set("q", item);
                  if (location.trim()) params.set("location", location);

                  const res = await fetch(`/api/search?${params.toString()}`);
                  const data = await res.json();
                  setResults(data);
                }}
                className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cuisine Slider */}
      <CuisineSlider />

      {/* Filters */}
      <div className="flex gap-3 mt-6 overflow-x-auto pb-3">
        <button
          className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300"
          onClick={() => applyFilter("<100")}
        >
          Under ₹100
        </button>

        <button
          className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300"
          onClick={() => applyFilter(">100")}
        >
          Above ₹100
        </button>

        <button
          className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300"
          onClick={() => applyRatingFilter(4)}
        >
          ⭐ 4+ Rating
        </button>

        <button
          className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300"
          onClick={() => applyRatingFilter(3)}
        >
          ⭐ 3+ Rating
        </button>
      </div>

      {/* Results */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Search Results</h2>

        {loading && <p>Loading...</p>}

        {!loading && results.length === 0 && (
          <p className="text-gray-500">No results yet. Try searching something.</p>
        )}

        <div className="grid gap-6 mt-4">
          {results.map((p) => (
            <div
              key={p._id}
              onClick={() => (window.location.href = `/store/${p.store._id}`)}
              className="p-4 bg-white shadow rounded-md border cursor-pointer hover:shadow-lg transition"
            >
              <div className="flex gap-4">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-20 h-20 rounded object-cover"
                />
                <div>
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <p className="text-sm text-gray-600">
                    {p.store.name} • {p.store.location}
                  </p>
                  <p className="text-yellow-500 font-bold mt-1">
                    ⭐ {p.rating}
                  </p>
                  <p className="mt-1 font-semibold">₹{p.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
