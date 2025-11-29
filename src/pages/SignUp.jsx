import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Frontend validations
    if (!name || !email || !password) {
      return setError("Please fill all fields");
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password, role },
        { headers: { "Content-Type": "application/json" } }
      );

      setSuccess(response.data.message);
      setError("");

      // Optional: Redirect to login after 2s
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      console.log(err.response?.data || err);
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="auth-root">
      <div className="auth-container">
        <h1>Register</h1>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}

        <div className="auth-form">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Student</option>
            <option>Employer</option>
            <option>Placement Officer</option>
          </select>

          <button className="primary-btn" onClick={handleRegister}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
