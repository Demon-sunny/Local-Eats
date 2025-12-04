export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "admin") {
    return <h1 className="p-6">Access Denied (Admins Only)</h1>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      <div className="grid gap-4">
        <a href="/admin/stores" className="p-4 bg-blue-100 rounded shadow">
          Manage Stores
        </a>

        <a href="/admin/products" className="p-4 bg-green-100 rounded shadow">
          Manage Products
        </a>
      </div>
    </div>
  );
}
