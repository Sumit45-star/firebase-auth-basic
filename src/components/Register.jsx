// ============================================
// Register Component
// ============================================
// Form to create a new user account
// Registration with Email & Password

import { useContext, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  // Step 1: Get createUser function from AuthContext
  const { createUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // Step 2: State for error messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Step 3: Form submit handler
  const handleRegister = (e) => {
    // Prevent default form submission (page reload)
    e.preventDefault();

    // Get email & password from the form
    const email = e.target.email.value;
    const password = e.target.password.value;

    // Reset messages
    setError("");
    setSuccess("");

    // Basic validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Step 4: Create user in Firebase
    createUser(email, password)
      .then((result) => {
        console.log("User created:", result.user);
        setSuccess("Account created successfully!");
        e.target.reset();
        navigate("/dashboard");
      })
      .catch((error) => {
        console.error("Error:", error.message);
        setError(error.message);
      });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2>Register / Sign Up</h2>

      <form onSubmit={handleRegister}>
        {/* Email Input */}
        <div style={{ marginBottom: "15px" }}>
          <label>Email:</label>
          <br />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        {/* Password Input */}
        <div style={{ marginBottom: "15px" }}>
          <label>Password:</label>
          <br />
          <input
            type="password"
            name="password"
            placeholder="Enter password (min 6 chars)"
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Register
        </button>
      </form>

      {/* Error & Success Messages */}
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      {success && <p style={{ color: "green", marginTop: "10px" }}>{success}</p>}

      {/* Login page er link */}
      <p style={{ marginTop: "15px" }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default Register;
