import { useEffect, useState } from "react";

export default function StoreProductList() {
  const [products, setProducts] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("/api/store/products", {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then(setProducts);
  }, [token]);

  const deleteProduct = async (id) => {
    const res = await fetch(`/api/store/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token }
    });

    const data = await res.json();
    alert(data.message);
    window.location.reload();
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Your Products</h1>

      <a
        href="/store/add-product"
        className="px-4 py-2 bg-green-600 text-white rounded shadow"
      >
        ➕ Add Product
      </a>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white shadow-lg rounded-lg p-4 hover:shadow-xl transition"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-40 object-cover rounded"
            />

            <h2 className="text-xl font-semibold mt-3">{p.name}</h2>
            <p className="text-gray-600">₹{p.price}</p>

            <div className="flex justify-between items-center mt-3">
              <a
                href={`/store/edit-product/${p._id}`}
                className="px-4 py-1 bg-orange-500 text-white rounded"
              >
                Edit
              </a>

              <button
                onClick={() => deleteProduct(p._id)}
                className="px-4 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
