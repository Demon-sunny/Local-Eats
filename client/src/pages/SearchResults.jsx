import { useState } from "react";
import SearchBar from "../components/SearchBar";
import StoreCard from "../components/StoreCard";

export default function SearchResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const doSearch = async (params) => {
    setLoading(true);
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => v !== undefined && v !== "" && qs.set(k, v));
    const res = await fetch(`/api/search?${qs.toString()}`);
    const json = await res.json();
    setResults(json.results);
    setLoading(false);
  };

  return (
    <div className="p-6">
      <SearchBar onSearch={doSearch} />
      <div className="mt-6">
        {loading ? <p>Loading...</p> : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map(item => (
              <StoreCard key={item._id || item.store._id} data={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
