// src/Pages/Signin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "./services/axiosInstance";
import "./Styles/Auth.css";

const Signin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle login submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axiosInstance.post("/auth/login", {
        username: formData.username,
        password: formData.password
      });

      // ✅ Save JWT token to localStorage
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);

      alert("Login successful!");
      navigate("/dashboard"); // redirect to dashboard
    } catch (err) {
      // Show exact backend error
      console.error(err.response?.data);
      setError(err.response?.data?.error || "Login failed!");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Sign In</h2>
        {error && <p className="error">{error}</p>}

        <input
          type="text"
          name="username"
          placeholder="Username or Email"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Signin;
