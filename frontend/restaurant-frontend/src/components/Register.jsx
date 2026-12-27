
import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function Register({ onShowLogin }) {

  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(user.email)) {
      alert("Please enter a valid email address!");
      return;
    }

    if (user.password.length < 8) {
      alert("Password must contain at least 8 characters!");
      return;
    }

    if (!/[A-Z]/.test(user.password)) {
      alert("Password must contain at least one uppercase letter!");
      return;
    }

    if (!/[0-9]/.test(user.password)) {
      alert("Password must contain at least one number!");
      return;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(user.password)) {
      alert("Password must contain at least one special character!");
      return;
    }

    if (user.password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/auth/register`,
        user
      );

      alert(response.data.message || "Registration successful!");

      setUser({
        username: "",
        email: "",
        password: ""
      });

      setConfirmPassword("");

      onShowLogin();

    } catch (error) {
      console.error("Registration error:", error);

      alert(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <section className="login-section">

      <form className="login-form" onSubmit={handleRegister}>

        <h2>Create Account</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={user.username}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={user.email}
          onChange={handleChange}
          required
        />

        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Enter password"
          value={user.password}
          onChange={handleChange}
          required
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            <icon name="eye-off" />
          ) : (
            <icon name="eye" />
          )}
        </button>

        <button type="submit">
          Register
        </button>

        <p>
          Already have an account?{" "}
          <button
            type="button"
            onClick={onShowLogin}
          >
            Login
          </button>
        </p>

      </form>

    </section>
  );
}

export default Register;
