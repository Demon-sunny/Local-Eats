import { useEffect, useState } from "react";
import { io } from "socket.io-client";

// ⭐ Connect to Socket.IO server (backend)
const socket = io("http://localhost:5000");

// ⭐ Function to send live GPS coordinates of delivery partner
const sendLocation = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
      socket.emit("deliveryLocation", {
        orderId: "ALL",     // Later: map orderId to specific order
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      });
    });
  }
};

export default function DeliveryDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [orders, setOrders] = useState([]);

  // ⭐ Fetch assigned orders for delivery partner
  useEffect(() => {
    fetch("/api/delivery/my-orders", {
      headers: { Authorization: "Bearer " + token }
    })
      .then((res) => res.json())
      .then(setOrders);
  }, [token]);

  // ⭐ Send location to backend every 5 seconds
  useEffect(() => {
    const interval = setInterval(sendLocation, 5000);
    return () => clearInterval(interval);
  }, []);

  // ⭐ Allow only delivery partners
  if (!user || user.role !== "delivery") {
    return <h1 className="p-6">Access Denied (Delivery Partners Only)</h1>;
  }

  // ⭐ Update delivery status (Accept → On the way → Delivered)
  const updateStatus = async (id, status) => {
    await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ status })
    });

    // ⭐ Send live status update to backend
    socket.emit("orderStatusUpdate", { orderId: id, status });

    window.location.reload();
  };


  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Delivery Partner Dashboard</h1>

      {orders.length === 0 && (
        <p>No orders assigned to you yet.</p>
      )}

      {orders.map((o) => (
        <div key={o._id} className="p-4 bg-white shadow rounded mb-4">

          <h2 className="text-xl font-bold">
            Order #{o._id.slice(-6)}
          </h2>

          <p><b>Customer:</b> {o.userId?.name}</p>
          <p><b>Total:</b> ₹{o.total}</p>
          <p><b>Status:</b> {o.status}</p>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => updateStatus(o._id, "accepted")}
              className="px-3 py-1 bg-orange-600 text-white rounded"
            >
              Accept
            </button>

            <button
              onClick={() => updateStatus(o._id, "on the way")}
              className="px-3 py-1 bg-orange-600 text-white rounded"
            >
              On The Way
            </button>

            <button
              onClick={() => updateStatus(o._id, "delivered")}
              className="px-3 py-1 bg-green-600 text-white rounded"
            >
              Delivered
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
