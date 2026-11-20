
import { useContext, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";
import { Link, useNavigate } from "react-router-dom";

import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

const Login = () => {
  const {
    signInUser,
    signInWithGoogle,
    signInWithGithub,
  } = useContext(AuthContext);

  const navigate = useNavigate();
  const [error, setError] = useState("");

  // Email and Password Login
  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    setError("");

    signInUser(email, password)
      .then((result) => {
        console.log("Logged in:", result.user);
        navigate("/");
      })
      .catch((error) => {
        console.error(error);
        setError(error.message);
      });
  };

  // Google Login
  const handleGoogleLogin = () => {
    setError("");

    signInWithGoogle()
      .then((result) => {
        console.log("Google login:", result.user);
        navigate("/");
      })
      .catch((error) => {
        console.error(error);
        setError(error.message);
      });
  };

  // GitHub Login
  const handleGithubLogin = () => {
    setError("");

    signInWithGithub()
      .then((result) => {
        console.log("GitHub login:", result.user);
        navigate("/");
      })
      .catch((error) => {
        console.error(error);
        setError(error.message);
      });
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
      }}
    >
      <h2>Login</h2>

      {/* Email and Password Form */}
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "15px" }}>
          <label>Email:</label>
          <br />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password:</label>
          <br />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              boxSizing: "border-box",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#2196F3",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: "17px",
          }}
        >
          Login
        </button>
      </form>

      {/* Divider */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          margin: "20px 0",
        }}
      >
        <hr style={{ flex: 1 }} />
        <span>OR</span>
        <hr style={{ flex: 1 }} />
      </div>

      {/* Google Login */}
      <button
        onClick={handleGoogleLogin}
        type="button"
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#DB4437",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
          marginBottom: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <FcGoogle size={23} />
        <span>Login with Google</span>
      </button>

      {/* GitHub Login */}
      <button
        onClick={handleGithubLogin}
        type="button"
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#333333",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <FaGithub size={23} />
        <span>Login with GitHub</span>
      </button>

      {/* Error Message */}
      {error && (
        <p style={{ color: "red", marginTop: "15px" }}>
          {error}
        </p>
      )}

      {/* Register Link */}
      <p style={{ marginTop: "20px" }}>
        New here? <Link to="/register">Create an account</Link>
      </p>
    </div>
  );
};

export default Login;
