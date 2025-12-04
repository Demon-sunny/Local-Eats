import { useCart } from "../context/useCart";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <div className="grid gap-6">
          {cart.map((item) => (
            <div key={item._id} className="p-4 bg-white shadow rounded-md border flex gap-4">

              <img src={item.image} className="w-20 h-20 rounded object-cover" alt={item.name} />

              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-600">₹{item.price}</p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    className="px-3 py-1 bg-gray-200 rounded"
                    onClick={() => decreaseQty(item._id)}
                  >
                    -
                  </button>

                  <span className="font-semibold">{item.qty}</span>

                  <button
                    className="px-3 py-1 bg-gray-200 rounded"
                    onClick={() => increaseQty(item._id)}
                  >
                    +
                  </button>

                  <button
                    className="px-3 py-1 bg-red-600 text-white rounded ml-4"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>

            </div>
          ))}

          {/* Total */}
          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <h2 className="text-xl font-bold">Total: ₹{total}</h2>

            <button
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded"
              onClick={async () => {
                try {
                  const token = localStorage.getItem("token");
                  if (!token) return window.location.href = "/login";

                  // 1️⃣ Create Razorpay order
                  const rpOrder = await fetch("/api/payment/create", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: "Bearer " + token
                    },
                    body: JSON.stringify({ amount: total })
                  });

                  const orderData = await rpOrder.json();
                  console.log("Order created:", orderData);

                  // 2️⃣ Open Razorpay popup
                  const options = {
                    key: "rzp_test_Rhyjbt66rC7Qqx", // Razorpay test key
                    amount: orderData.amount,
                    currency: "INR",
                    name: "LocalEats",
                    description: "Food Order Payment",
                    order_id: orderData.id,

                    handler: async function (response) {
                      try {
                        console.log("Payment response from Razorpay:", response);

                        // 3️⃣ Verify payment on backend
                        const verify = await fetch("/api/payment/verify", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: "Bearer " + token
                          },
                          body: JSON.stringify(response)
                        });

                        console.log("Verification response status:", verify.status);
                        const result = await verify.json();
                        console.log("Verification result:", result);

                        if (result.message === "Payment Verified") {
                          // SAVE ORDER IN DATABASE
                          const orderResponse = await fetch("/api/orders", {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json",
                              Authorization: "Bearer " + token
                            },
                            body: JSON.stringify({ items: cart, total })
                          });

                          const orderResult = await orderResponse.json();
                          console.log("Order saved:", orderResult);

                          localStorage.removeItem("cart");
                          window.location.href = "/order-success";
                        } else {
                          console.error("Payment verification failed:", result);
                          alert("Payment verification failed: " + (result.message || "Unknown error"));
                        }
                      } catch (error) {
                        console.error("Error in payment handler:", error);
                        alert("Error processing payment: " + error.message);
                      }
                    },

                    theme: { color: "#3399cc" }
                  };

                  const rzp = new window.Razorpay(options);
                  rzp.open();
                } catch (error) {
                  console.error("Error initiating payment:", error);
                  alert("Error initiating payment: " + error.message);
                }
              }}
            >
              Pay ₹{total}
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
