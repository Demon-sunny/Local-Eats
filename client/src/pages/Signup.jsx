import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    alert(data.message);
    if (res.ok) {
      window.location.href = "/login";
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">Signup</h1>

      <form onSubmit={submit} className="grid gap-4">
        <input
          name="name"
          placeholder="Name"
          className="p-3 border rounded"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="p-3 border rounded"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="p-3 border rounded"
          onChange={handleChange}
        />

        <select
          name="role"
          className="p-3 border rounded"
          onChange={handleChange}
        >
          <option value="customer">Customer</option>
          <option value="store">Store Owner</option>
          <option value="delivery">Delivery Partner</option>
          <option value="admin">Admin</option>
        </select>

        <button className="bg-orange-600 text-white p-3 rounded">
          Signup
        </button>
        <p className="text-center mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-orange-600 font-bold">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
