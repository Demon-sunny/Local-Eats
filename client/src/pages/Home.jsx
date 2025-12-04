import { useNavigate } from "react-router-dom";
import CuisineSlider from "../components/CuisineSlider";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search for restaurants and food"
          className="w-full p-4 border rounded-xl shadow-sm"
          onFocus={() => navigate("/search")}   // 👈 This opens Search page
        />
      </div>

      <CuisineSlider />
    </div>
  );
}
