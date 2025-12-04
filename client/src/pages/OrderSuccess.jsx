export default function OrderSuccess() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        🎉 Order Placed Successfully!
      </h1>
      <p className="text-lg">Thank you for ordering. Track your order in "My Orders".</p>

      <a href="/my-orders" className="mt-4 inline-block bg-orange-600 text-white px-4 py-2 rounded">
        View Orders
      </a>
    </div>
  );
}
