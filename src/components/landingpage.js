import React, { useState } from "react";
import "./Login.css";
import bgImage from "../images/good-shepherd.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
    navigate("/dashboard", { state: { user: email } });
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="overlay">
        <div className="login-card">
          <h2 className="org-title">
            ✝ Bahare Paris (Bahare, Sishne, Haladpada) ✝
          </h2>
          <p className="subtitle">Paris priest Login</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <p className="verse">
            “For where two or three gather in my name,
            there am I with them.”
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
