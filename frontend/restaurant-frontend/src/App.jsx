
import { useState, useEffect } from "react";
import axios from "axios";

import BackToTop from "./components/BackToTop";
import About from "./components/About";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import AddFood from "./components/AddFood";
import Register from "./components/Register";

function App() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [showPassword, setShowPassword] = useState(false);
  const [foodItems, setFoodItems] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [loginError, setLoginError] = useState("");

  const [showRegister, setShowRegister] = useState(false);

  const authConfig = currentUser
    ? {
        auth: {
          username: currentUser.username,
          password: currentUser.password
        }
      }
    : {};

  const isAdmin = currentUser?.role === "ROLE_ADMIN";

  // Fetch food items
  const fetchFoodItems = () => {
    setLoading(true);
    setError(false);

    axios
      .get("http://localhost:8082/api/food", authConfig)
      .then((response) => {
        setFoodItems(response.data);
      })
      .catch((error) => {
        console.log("Error fetching food items:", error);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Fetch food only after successful login
  useEffect(() => {
    if (currentUser) {
      fetchFoodItems();
    }
  }, [currentUser]);

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    try {
  const response = await axios.get(
    `${API_URL}/api/auth/me`,
    {
      auth: {
        username: username,
        password: password
      }
    }
  );

      setCurrentUser({
        username: response.data.username,
        password: password,
        role: response.data.role
      });

      setPassword("");
      setShowPassword(false);
      setSelectedFood(null);
      setShowRegister(false);
    } catch (error) {
      console.log("Login error:", error);
      setLoginError("Invalid username or password.");
    }
  };

  // Logout
  const handleLogout = () => {
    setCurrentUser(null);
    setFoodItems([]);
    setUsername("");
    setPassword("");
    setShowPassword(false);
    setSelectedFood(null);
    setLoginError("");
    setShowRegister(false);
  };

  // Eye icon
  const EyeIcon = ({ hidden }) => (
    hidden ? (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 3l18 18" />
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 7 9 7a14 14 0 0 1-3 3.7" />
        <path d="M6.6 6.6C4.1 8.1 3 12 3 12s4 7 9 7a9 9 0 0 0 3-.5" />
      </svg>
    ) : (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  );

  return (
    <div>
      {!currentUser ? (
        /* LOGIN AND REGISTRATION PAGE */
        <section className="login-section">
          {showRegister ? (
            <Register
              onShowLogin={() => {
                setShowRegister(false);
                setLoginError("");
              }}
            />
          ) : (
            <form
              className="login-form"
              onSubmit={handleLogin}
              autoComplete="off"
            >
              <h2>Restaurant Login</h2>

              <input
                type="text"
                autoComplete="off"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  <EyeIcon hidden={showPassword} />
                </button>
              </div>

              <button type="submit">Login</button>

              {loginError && (
                <p className="login-error">{loginError}</p>
              )}

              <p>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setShowRegister(true)}
                >
                  Register
                </button>
              </p>
            </form>
          )}
        </section>
      ) : (
        /* RESTAURANT WEBSITE AFTER LOGIN */
        <>
          <Navbar onLogout={handleLogout} />

          <Hero />

          <About />

          {/* MENU */}
          {loading ? (
            <div className="loading">
              Loading delicious food...
            </div>
          ) : error ? (
            <div className="error-message">
              <p>Unable to load food items. Please try again.</p>
              <button onClick={fetchFoodItems}>Retry</button>
            </div>
          ) : (
            <Menu
              foodItems={foodItems}
              onFoodAdded={fetchFoodItems}
              onEditFood={setSelectedFood}
              isAdmin={isAdmin}
              authConfig={authConfig}
            />
          )}

          {/* ADMIN ADD FOOD */}
          {isAdmin && (
            <AddFood
              onFoodAdded={fetchFoodItems}
              selectedFood={selectedFood}
              onCancelEdit={() => setSelectedFood(null)}
              authConfig={authConfig}
            />
          )}

          <BackToTop />

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
