import { useState, useEffect } from "react";
import { io } from "socket.io-client";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("/api/orders/my-orders", {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then(setOrders);

    // ⭐ Live updates
    const socket = io("http://localhost:5000");

    socket.on("orderStatusChanged", (update) => {
      setOrders((prev) =>
        prev.map((order) =>
          order._id === update.orderId
            ? { ...order, status: update.status }
            : order
        )
      );
    });

    return () => socket.disconnect();
  }, []);


  return (
    <div className="p-6">
      <h1 className="text-3xl font-bld mb-4">My Orders</h1>

      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map((o) => (
        <div key={o._id} className="p-4 border rounded mb-4 bg-white shadow">
          <h2 className="text-xl font-bold mb-2">Order #{o._id.slice(-6)}</h2>

          {o.items.map((i) => (
            <p key={i.productId}>
              🍽️ {i.name} × {i.qty} — ₹{i.price * i.qty}
            </p>
          ))}

          <p className="font-bold mt-2">Total: ₹{o.total}</p>
          <p className="text-orange-600">Status: {o.status}</p>

          {/* ⭐ TRACK ORDER BUTTON (Add this) */}
          {["accepted", "on the way"].includes(o.status) && (
            <a
              href={`/track-order?orderId=${o._id}`}
              className="mt-3 inline-block bg-green-600 text-white px-4 py-2 rounded shadow"
            >
              Track Delivery 🚚
            </a>
          )}

          {/* ⭐ Show message if order is delivered */}
          {o.status === "delivered" && (
            <p className="text-green-600 mt-2 font-semibold">
              Delivered ✔
            </p>
          )}

        </div>
      ))}
    </div>
  );
}
