import { cuisines } from "../data/cuisines";
import { useNavigate } from "react-router-dom";

export default function CuisineSlider() {
  const navigate = useNavigate();

  const handleCuisineClick = (cuisineName) => {
    navigate(`/search?category=${cuisineName}`);
  };

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Popular Cuisines</h2>

      <div className="flex gap-8 overflow-x-auto scrollbar-hide py-3">
        {cuisines.map((cuisine, index) => (
          <div
            key={index}
            className="shrink-0 text-center cursor-pointer"
            onClick={() => handleCuisineClick(cuisine.name)}
          >
            <img
              src={cuisine.image}
              alt={cuisine.name}
              className="w-20 h-20 rounded-full object-cover shadow"
            />
            <p className="mt-2 text-gray-700 font-medium">{cuisine.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
