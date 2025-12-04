import { useEffect, useState } from "react";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [stores, setStores] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    storeId: "",
    description: "",
    price: 0,
    category: "",
    rating: 4.0,
    image: "",
    isAvailable: true,
  });

  const token = localStorage.getItem("token");

  // Fetch all products
  const fetchProducts = () => {
    fetch("/api/admin/products", {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then(setProducts)
      .catch((err) => {
        console.error("Error fetching products:", err);
        alert("Failed to fetch products. Check console for details.");
      });
  };

  // Fetch all stores for dropdown
  const fetchStores = () => {
    fetch("/api/admin/stores", {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then(setStores)
      .catch((err) => {
        console.error("Error fetching stores:", err);
      });
  };

  useEffect(() => {
    fetchProducts();
    fetchStores();
  }, [token]);

  // Handle form input changes
  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  // Open form for creating new product
  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      storeId: "",
      description: "",
      price: 0,
      category: "",
      rating: 4.0,
      image: "",
      isAvailable: true,
    });
    setShowForm(true);
  };

  // Open form for editing existing product
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      storeId: product.storeId?._id || product.storeId,
      description: product.description || "",
      price: product.price,
      category: product.category || "",
      rating: product.rating || 4.0,
      image: product.image || "",
      isAvailable: product.isAvailable !== false,
    });
    setShowForm(true);
  };

  // Create or update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingProduct
        ? `/api/admin/products/${editingProduct._id}`
        : "/api/admin/products";

      const method = editingProduct ? "PUT" : "POST";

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
        alert(editingProduct ? "Product updated successfully!" : "Product created successfully!");
        setShowForm(false);
        setEditingProduct(null);
        setFormData({
          name: "",
          storeId: "",
          description: "",
          price: 0,
          category: "",
          rating: 4.0,
          image: "",
          isAvailable: true,
        });
        fetchProducts(); // Refresh the list
      } else {
        alert("Error: " + (data.error || "Failed to save product"));
      }
    } catch (err) {
      console.error("Error saving product:", err);
      alert("Failed to save product. Check console for details.");
    }
  };

  // Delete product
  const handleDelete = async (id, name) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });

      const data = await res.json();

      if (res.ok) {
        alert("Product deleted successfully!");
        fetchProducts(); // Refresh the list
      } else {
        alert("Error: " + (data.error || "Failed to delete product"));
      }
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product. Check console for details.");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manage Products</h1>
        <button
          onClick={handleAddNew}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Add New Product
        </button>
      </div>

      {/* Add/Edit Product Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-bold mb-4">
            {editingProduct ? "Edit Product" : "Add New Product"}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Product Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded"
                placeholder="e.g., Margherita Pizza"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Store *</label>
              <select
                name="storeId"
                value={formData.storeId}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded"
              >
                <option value="">Select a store</option>
                {stores.map((store) => (
                  <option key={store._id} value={store._id}>
                    {store.name} ({store.location})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-semibold mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                rows="3"
                placeholder="Product description"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Price (₹) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full p-2 border rounded"
                placeholder="e.g., 299"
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
                placeholder="e.g., Pizza, Rolls"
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

            <div className="col-span-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-sm font-semibold">Available for sale</span>
              </label>
            </div>

            <div className="col-span-2 flex gap-3">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {editingProduct ? "Update Product" : "Create Product"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingProduct(null);
                }}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left border">Name</th>
              <th className="p-3 text-left border">Store</th>
              <th className="p-3 text-left border">Category</th>
              <th className="p-3 text-left border">Price</th>
              <th className="p-3 text-left border">Rating</th>
              <th className="p-3 text-left border">Available</th>
              <th className="p-3 text-left border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">
                  No products found. Add your first product!
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p._id} className="hover:bg-gray-50">
                  <td className="p-3 border">{p.name}</td>
                  <td className="p-3 border">{p.storeId?.name || "N/A"}</td>
                  <td className="p-3 border">{p.category || "N/A"}</td>
                  <td className="p-3 border">₹{p.price}</td>
                  <td className="p-3 border">⭐ {p.rating}</td>
                  <td className="p-3 border">
                    <span className={`px-2 py-1 rounded text-xs ${p.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {p.isAvailable ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="p-3 border">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p._id, p.name)}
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
