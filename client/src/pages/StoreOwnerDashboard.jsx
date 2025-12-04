export default function StoreOwnerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  // Only allow store owners
  if (!user || user.role !== "store") {
    return <h1 className="p-6">Access Denied (Store Owners Only)</h1>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Store Owner Dashboard</h1>

      <div className="grid gap-4">
        <a
          href="/store/products"
          className="p-4 bg-orange-100 rounded-lg shadow hover:bg-orange-200 transition"
        >
          📦 Manage Products
        </a>

        <a
          href="/store/add-product"
          className="p-4 bg-green-100 rounded-lg shadow hover:bg-green-200 transition"
        >
          ➕ Add New Product
        </a>

        <a
          href="/store/orders"
          className="p-4 bg-blue-100 rounded-lg shadow hover:bg-blue-200 transition"
        >
          🧾 View Orders for Your Store
        </a>
      </div>
    </div>
  );
}
