import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EditProduct() {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState(null);

  useEffect(() => {
    fetch(`/api/store/products`, {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then((products) => {
        const product = products.find((p) => p._id === id);
        setForm(product);
      });
  }, [id, token]);

  if (!form) return <p>Loading...</p>;

  const saveChanges = async (e) => {
    e.preventDefault();

    await fetch(`/api/store/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify(form)
    });

    alert("Updated successfully!");
    window.location.href = "/store/products";
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Edit Product</h1>

      <form onSubmit={saveChanges} className="grid gap-4">

        <input
          type="text"
          value={form.name}
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          value={form.price}
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          type="text"
          value={form.image}
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <input
          type="text"
          value={form.category}
          className="p-2 border rounded"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <button className="px-4 py-2 bg-orange-600 text-white rounded">
          Save Changes
        </button>

      </form>
    </div>
  );
}
