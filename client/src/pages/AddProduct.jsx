import { useState } from "react";

export default function AddProduct() {
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    category: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/store/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();
alert(data.message);
window.location.href = "/store/products";

  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Add New Product</h1>

      <form onSubmit={handleSubmit} className="grid gap-4">
        
        <input
          type="text"
          placeholder="Product Name"
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price"
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          type="text"
          placeholder="Image URL"
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <input
          type="text"
          placeholder="Category (Pizza, Burger, Chinese...)"
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <button className="px-4 py-2 bg-green-600 text-white rounded">
          Add Product
        </button>
      </form>
    </div>
  );
}
