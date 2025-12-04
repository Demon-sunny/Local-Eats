import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      alert("Login successful!");

      // Redirect based on role
      switch (data.user.role) {
        case "store":
          window.location.href = "/store-dashboard";
          break;
        case "delivery":
          window.location.href = "/delivery-dashboard";
          break;
        case "admin":
          window.location.href = "/admin";
          break;
        case "customer":
        default:
          window.location.href = "/home";
          break;
      }
    } else {
      alert(data.message || "Login failed");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">Login</h1>

      <form onSubmit={submit} className="grid gap-4">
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

        <button className="bg-orange-600 text-white p-3 rounded">
          Login
        </button>
        <p className="text-center mt-4">
          Don't have an account?{" "}
          <a href="/signup" className="text-orange-600 font-bold">
            Signup
          </a>
        </p>
      </form>
    </div>
  );
}
