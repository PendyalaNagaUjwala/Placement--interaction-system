import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext"; // Make sure AuthContext is set up
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaQuestion, setCaptchaQuestion] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaSolution, setCaptchaSolution] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth(); // Get login function from context

  useEffect(() => {
    const c = generateMathCaptcha();
    setCaptchaQuestion(c.question);
    setCaptchaSolution(c.solution);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Validations
    if (!email || !password) return setError("Please fill all fields");
    if (!captchaAnswer.trim()) return setError("Please answer the captcha");
    if (parseInt(captchaAnswer) !== captchaSolution)
      return setError("Captcha answer is incorrect");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      const user = response.data.user;

      // Store user in context
      login(user);

      // Redirect based on role
      if (user.role === "Student") navigate("/student");
      else if (user.role === "Employer") navigate("/employer");
      else if (user.role === "Placement Officer") navigate("/officer");

    } catch (err) {
      console.log(err.response?.data || err);
      setError(err.response?.data?.error || "Invalid email or password");
    }
  };

  return (
    <div className="auth-root">
      <div className="auth-container">
        <h1>Login</h1>
        {error && <div className="form-error">{error}</div>}

        <div className="auth-form">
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

          {/* CAPTCHA */}
          <div className="captcha-row">
            <label>Captcha: Solve to continue</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ padding: "8px 12px", background: "#f2f2f2", borderRadius: 4 }}>
                {captchaQuestion || "..."}
              </div>
              <input
                type="text"
                placeholder="Answer"
                value={captchaAnswer}
                onChange={(e) => setCaptchaAnswer(e.target.value)}
                style={{ width: 100 }}
              />
              <button
                type="button"
                onClick={() => {
                  const c = generateMathCaptcha();
                  setCaptchaQuestion(c.question);
                  setCaptchaSolution(c.solution);
                  setCaptchaAnswer("");
                  setError("");
                }}
              >
                ↻
              </button>
            </div>
          </div>

          <button className="primary-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper math captcha
function generateMathCaptcha() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const op = Math.random() > 0.5 ? "+" : "-";
  const question = `${a} ${op} ${b} = ?`;
  const solution = op === "+" ? a + b : a - b;
  return { question, solution };
}
