import { useEffect, useState } from "react";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("/api/orders", {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then(setOrders);
  }, [token]);

  const updateStatus = async (id, status) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ status })
    });

    const data = await res.json();
    alert(data.message);
    window.location.reload();
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">All Orders</h1>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">User</th>
            <th className="p-2 border">Items</th>
            <th className="p-2 border">Total</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td className="p-2 border">{o.userId?.email}</td>
              <td className="p-2 border">
                {o.items.map((i) => (
                  <p key={i.productId}>
                    {i.name} × {i.qty}
                  </p>
                ))}
              </td>
              <td className="p-2 border">₹{o.total}</td>

              <td className="p-2 border">{o.status}</td>

              <td className="p-2 border">
                <select
                  className="border p-2"
                  onChange={(e) => updateStatus(o._id, e.target.value)}
                >
                  <option>Change</option>
                  <option value="accepted">Accepted</option>
                  <option value="preparing">Preparing</option>
                  <option value="on the way">On The Way</option>
                  <option value="delivered">Delivered</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
