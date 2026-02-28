import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const admin = users.find(
      u =>
        u.email === form.email &&
        u.password === form.password &&
        u.role === "admin"
    );

    if (!admin) {
      alert("Invalid admin credentials");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(admin));
    navigate("/admin-dashboard");
  };

  return (
    <div>
      <h2>Admin Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Admin Email"
          required
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <br />

        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <br /><br />

        <button>Login as Admin</button>
      </form>
    </div>
  );
}

export default AdminLogin;