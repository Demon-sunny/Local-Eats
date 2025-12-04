import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useState } from "react";

// Import scooter icon
import scooterIconImg from "../assets/scooter.png";

// Helper to read orderId from URL
function getOrderIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("orderId");
}

export default function TrackOrder() {
  const orderId = getOrderIdFromURL();

  // ⭐ Refs used by Leaflet
  const mapRef = useRef(null);
  const riderMarkerRef = useRef(null);
  const storeMarkerRef = useRef(null);
  const customerMarkerRef = useRef(null);
  const routeLineRef = useRef(null);

  // ⭐ Previous rider position (for rotation + movement)
  const prevPos = useRef({ lat: null, lng: null });

  // ⭐ ETA, Status, Distance left
  const etaRef = useRef("Calculating ETA...");
  const statusRef = useRef("Waiting for updates...");
  const distanceRef = useRef("Calculating...");

  // ⭐ Scooter icon
  const scooterIcon = L.icon({
    iconUrl: scooterIconImg,
    iconSize: [55, 55],
    iconAnchor: [27, 27],
  });

  // ⭐ Dummy store & customer coordinates (replace with real DB later)
  const storeLocation = { lat: 17.3850, lng: 78.4867 };
  const customerLocation = { lat: 17.4500, lng: 78.4200 };

  // ⭐ Dummy rider info (replace with backend later)
  const riderInfo = {
    name: "Ramesh Kumar",
    vehicle: "TS09 AB 1234",
    phone: "9876543210"
  };

  const [orderDetails, setOrderDetails] = useState(null);

  // Fetch order details once
  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then(res => res.json())
      .then(setOrderDetails);
  }, [orderId]);


  // ⭐ Distance calculation (haversine)
  function getDistanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) ** 2;

    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  // ⭐ Calculate angle for rotating scooter
  function getRotationAngle(oldLat, oldLng, newLat, newLng) {
    const dx = newLng - oldLng;
    const dy = newLat - oldLat;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  // ⭐ Smooth marker animation (Swiggy-like)
  function animateMarker(marker, fromLat, fromLng, toLat, toLng) {
    let frames = 60;
    let count = 0;

    const latStep = (toLat - fromLat) / frames;
    const lngStep = (toLng - fromLng) / frames;

    const interval = setInterval(() => {
      count++;
      const lat = fromLat + latStep * count;
      const lng = fromLng + lngStep * count;

      marker.setLatLng([lat, lng]);

      if (count === frames) clearInterval(interval);
    }, 16);
  }

  useEffect(() => {
    const socket = io("http://localhost:5000");

    // ⭐ Initialize map once
    if (!mapRef.current) {
      mapRef.current = L.map("map").setView(
        [storeLocation.lat, storeLocation.lng],
        13
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png")
        .addTo(mapRef.current);
    }

    // ⭐ Store marker
    if (!storeMarkerRef.current) {
      storeMarkerRef.current = L.marker([storeLocation.lat, storeLocation.lng], {
        title: "Store",
      })
        .addTo(mapRef.current)
        .bindPopup("Store Location 🏪");
    }

    // ⭐ Customer marker
    if (!customerMarkerRef.current) {
      customerMarkerRef.current = L.marker(
        [customerLocation.lat, customerLocation.lng],
        { title: "Customer" }
      )
        .addTo(mapRef.current)
        .bindPopup("Your Location 🏠");
    }

    // ⭐ Draw initial route line
    if (!routeLineRef.current) {
      routeLineRef.current = L.polyline(
        [
          [storeLocation.lat, storeLocation.lng],
          [customerLocation.lat, customerLocation.lng]
        ],
        {
          color: "blue",
          weight: 5,
          opacity: 0.6,
          dashArray: "10,10",
        }
      ).addTo(mapRef.current);
    }

    // ⭐ Live rider location updates
    socket.on("locationUpdate", (data) => {
      const { lat, lng } = data;

      if (!riderMarkerRef.current) {
        // First-time create marker
        riderMarkerRef.current = L.marker([lat, lng], {
          icon: scooterIcon,
          title: "Delivery Partner",
        })
          .addTo(mapRef.current)
          .bindPopup("Delivery Partner 🛵");

        prevPos.current = { lat, lng };
      } else {
        const oldLat = prevPos.current.lat;
        const oldLng = prevPos.current.lng;

        // Smooth animation
        animateMarker(riderMarkerRef.current, oldLat, oldLng, lat, lng);

        // Rotation
        const angle = getRotationAngle(oldLat, oldLng, lat, lng);
        riderMarkerRef.current._icon.style.transform = `rotate(${angle}deg)`;

        prevPos.current = { lat, lng };
      }

      // ⭐ Move map to rider
      mapRef.current.setView([lat, lng]);

      // ⭐ Update polyline dynamically
      routeLineRef.current.setLatLngs([
        [storeLocation.lat, storeLocation.lng],
        [lat, lng],
        [customerLocation.lat, customerLocation.lng]
      ]);

      // ⭐ Calculate distance left
      const distanceKm = getDistanceKm(lat, lng, customerLocation.lat, customerLocation.lng);
      distanceRef.current = `${distanceKm.toFixed(2)} km away`;

      // ⭐ ETA calculation
      const speedKmHr = 32; // average speed
      const etaMinutes = Math.max(
        1,
        Math.ceil((distanceKm / speedKmHr) * 60)
      );

      etaRef.current = `Arriving in ${etaMinutes} min`;
    });

    // ⭐ Live order status updates
    socket.on("orderStatusChanged", (data) => {
      if (data.orderId === orderId) {
        statusRef.current = `Status: ${data.status}`;
      }
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Live Delivery Tracking</h1>

      <p className="text-green-600 text-lg">{etaRef.current}</p>
      <p className="text-orange-600 text-lg">{distanceRef.current}</p>
      <p className="text-orange-600 mb-4">{statusRef.current}</p>

      {/* ⭐ Map */}
      <div
        id="map"
        className="w-full h-[500px] rounded shadow mb-40"
        style={{ zIndex: 1 }}
      ></div>

      {/* ⭐ Swiggy-style Bottom Card */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl rounded-t-2xl p-5 border-t z-[999]">

        <div className="flex items-center gap-4">
          <img src={scooterIconImg} className="w-12 h-12 rounded-full border" />
          <div>
            <p className="text-lg font-bold">{riderInfo.name}</p>
            <p className="text-gray-600 text-sm">{riderInfo.vehicle}</p>
          </div>
        </div>

        <hr className="my-3" />

        <p className="text-green-600 font-semibold text-xl">{etaRef.current}</p>
        <p className="text-orange-600 text-lg">{distanceRef.current}</p>
        <p className="text-orange-600 text-lg">{statusRef.current}</p>

        {/* Call Button */}
        <a
          href={`tel:${riderInfo.phone}`}
          className="mt-4 w-full block text-center bg-green-600 text-white py-3 rounded-xl font-semibold shadow"
        >
          📞 Call Delivery Partner
        </a>

        {/* ⭐ Order Summary */}
        <div className="mt-5 p-4 bg-gray-100 rounded-xl">
          <h2 className="text-lg font-bold mb-2">Order Summary</h2>

          {!orderDetails ? (
            <p className="text-gray-600">Loading order...</p>
          ) : (
            <>
              {orderDetails.items.map((item) => (
                <p key={item.productId} className="text-gray-700">
                  • {item.name} × {item.qty} — ₹{item.price * item.qty}
                </p>
              ))}

              <hr className="my-3" />

              <p className="font-bold text-lg">Total: ₹{orderDetails.total}</p>

              <p className="text-green-600">
                {orderDetails.paymentStatus === "paid"
                  ? "Paid Online"
                  : "Cash on Delivery"}
              </p>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
