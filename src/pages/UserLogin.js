import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Captcha from "../components/Captcha";

function UserLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [captchaValid, setCaptchaValid] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!captchaValid) {
      alert("Please complete the captcha");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.email === form.email &&
        u.password === form.password &&
        u.role === "user"
    );

    if (!user) {
      alert("Invalid user credentials");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h2>User Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          {/* CAPTCHA */}
          <Captcha onVerify={setCaptchaValid} />

          <button type="submit">
            Login
          </button>

        </form>

        <p style={{ marginTop: "15px" }}>
          Don’t have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default UserLogin;