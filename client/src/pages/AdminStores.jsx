import { useEffect, useState } from "react";

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStore, setEditingStore] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    category: "",
    rating: 4.0,
    image: "",
    deliveryTime: "",
  });

  const token = localStorage.getItem("token");

  // Fetch all stores
  const fetchStores = () => {
    fetch("/api/admin/stores", {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then(setStores)
      .catch((err) => {
        console.error("Error fetching stores:", err);
        alert("Failed to fetch stores. Check console for details.");
      });
  };

  useEffect(() => {
    fetchStores();
  }, [token]);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Open form for creating new store
  const handleAddNew = () => {
    setEditingStore(null);
    setFormData({
      name: "",
      location: "",
      category: "",
      rating: 4.0,
      image: "",
      deliveryTime: "",
    });
    setShowForm(true);
  };

  // Open form for editing existing store
  const handleEdit = (store) => {
    setEditingStore(store);
    setFormData({
      name: store.name,
      location: store.location,
      category: store.category || "",
      rating: store.rating || 4.0,
      image: store.image || "",
      deliveryTime: store.deliveryTime || "",
    });
    setShowForm(true);
  };

  // Create or update store
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingStore
        ? `/api/admin/stores/${editingStore._id}`
        : "/api/admin/stores";

      const method = editingStore ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert(editingStore ? "Store updated successfully!" : "Store created successfully!");
        setShowForm(false);
        setEditingStore(null);
        setFormData({
          name: "",
          location: "",
          category: "",
          rating: 4.0,
          image: "",
          deliveryTime: "",
        });
        fetchStores(); // Refresh the list
      } else {
        alert("Error: " + (data.error || "Failed to save store"));
      }
    } catch (err) {
      console.error("Error saving store:", err);
      alert("Failed to save store. Check console for details.");
    }
  };

  // Delete store
  const handleDelete = async (id, name) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/stores/${id}`, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });

      const data = await res.json();

      if (res.ok) {
        alert("Store deleted successfully!");
        fetchStores(); // Refresh the list
      } else {
        alert("Error: " + (data.error || "Failed to delete store"));
      }
    } catch (err) {
      console.error("Error deleting store:", err);
      alert("Failed to delete store. Check console for details.");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manage Stores</h1>
        <button
          onClick={handleAddNew}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Add New Store
        </button>
      </div>

      {/* Add/Edit Store Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-bold mb-4">
            {editingStore ? "Edit Store" : "Add New Store"}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Store Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded"
                placeholder="e.g., Pizza Palace"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded"
                placeholder="e.g., 34block"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="e.g., Italian Cuisine"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Rating</label>
              <input
                type="number"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                min="0"
                max="5"
                step="0.1"
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Image URL</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Delivery Time</label>
              <input
                type="text"
                name="deliveryTime"
                value={formData.deliveryTime}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="e.g., 30-40 min"
              />
            </div>

            <div className="col-span-2 flex gap-3">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {editingStore ? "Update Store" : "Create Store"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingStore(null);
                }}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stores Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left border">Name</th>
              <th className="p-3 text-left border">Location</th>
              <th className="p-3 text-left border">Category</th>
              <th className="p-3 text-left border">Rating</th>
              <th className="p-3 text-left border">Delivery Time</th>
              <th className="p-3 text-left border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {stores.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No stores found. Add your first store!
                </td>
              </tr>
            ) : (
              stores.map((s) => (
                <tr key={s._id} className="hover:bg-gray-50">
                  <td className="p-3 border">{s.name}</td>
                  <td className="p-3 border">{s.location}</td>
                  <td className="p-3 border">{s.category || "N/A"}</td>
                  <td className="p-3 border">⭐ {s.rating}</td>
                  <td className="p-3 border">{s.deliveryTime || "N/A"}</td>
                  <td className="p-3 border">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(s)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s._id, s.name)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
