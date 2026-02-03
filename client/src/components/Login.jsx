import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../css/Login.css";
import axios from "axios";

axios.defaults.withCredentials = true;

const Login = ({ setRoleVar }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // stops page refresh
    setError("");

    try {
      const res = await axios.post("http://localhost:3001/auth/login", {
        username,
        password,
        role,
      });

      if (res.data?.login && res.data?.role === "admin") {
        setRoleVar("admin");
        navigate("/dashboard");
      } else if (res.data?.login && res.data?.role === "student") {
        setRoleVar("student");
        navigate("/");
      } else {
        setError("Invalid username or password.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed. Try again.");
      console.log(err);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Login</h2>
        <p className="login-subtitle">Sign in to continue.</p>

        {/* Optional error message */}
        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="input-with-icon">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                className="icon-btn"
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="admin">admin</option>
              <option value="student">student</option>
            </select>
          </div>

          <button className="btn-login" type="submit">
            Login
          </button>

          <p className="bottom-text">
            Don’t have an account?{" "}
            <Link className="link" to="/register">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
