import React, { useState } from "react";
import axios from "axios";

export default function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Student");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          role,
          password,
        }
      );

      alert(response.data.message);
    } catch (err) {
      console.log(err);
      alert("Registration failed");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Full Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <select onChange={(e) => setRole(e.target.value)}>
        <option>Student</option>
        <option>Employer</option>
        <option>Placement Officer</option>
      </select>

      <input
        type="password"
        placeholder="Confirm your password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSubmit}>Sign Up</button>
    </div>
  );
}
