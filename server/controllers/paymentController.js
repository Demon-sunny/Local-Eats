import Razorpay from "razorpay";
import crypto from "crypto";

const razor = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// 1️⃣ Create Razorpay Order
export const createOrder = async (req, res) => {
  const { amount } = req.body;

  const options = {
    amount: amount * 100, // convert to paise
    currency: "INR",
    receipt: "receipt_" + Date.now()
  };

  try {
    const order = await razor.orders.create(options);
    console.log("Order created:", order);
    res.json(order);
  } catch (err) {
    console.error("Razorpay order creation failed:", err);
    res.status(500).json({ error: "Razorpay order failed" });
  }
};

// 2️⃣ Verify payment signature
export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    console.log("Payment verification request:", {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    });

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      console.error("Missing payment parameters");
      return res.status(400).json({ message: "Missing payment parameters" });
    }

    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest("hex");

    console.log("Expected signature:", expectedSign);
    console.log("Received signature:", razorpay_signature);
    console.log("Signatures match:", razorpay_signature === expectedSign);

    if (razorpay_signature === expectedSign) {
      console.log("✅ Payment verified successfully");
      res.json({ message: "Payment Verified" });
    } else {
      console.error("❌ Payment verification failed - signature mismatch");
      res.status(400).json({ message: "Invalid payment signature" });
    }
  } catch (error) {
    console.error("Error in payment verification:", error);
    res.status(500).json({ message: "Payment verification error", error: error.message });
  }
};
