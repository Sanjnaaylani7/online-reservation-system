

///coreect
import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setLoggedIn(true);
        setError("");
      } else {
        setError(data.message || "Invalid credentials");
        setLoggedIn(false);
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please check if backend is running.");
      setLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* SUCCESS MESSAGE */}
      {/* {loggedIn && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            backgroundColor: "#4CAF50",
            color: "black",
            padding: "15px 30px",
            borderRadius: "8px",
            fontWeight: "bold",
            zIndex: 1000,
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        >
          ✅ Login Successful! Email Sent 📧
        </div>
      )} */}

{loggedIn && (
  <div
    style={{
      position: "fixed",
      top: "20px",
      backgroundColor: "#4CAF50",
      color: "black", // 👈 fixed
      padding: "15px 30px",
      borderRadius: "8px",
      fontWeight: "bold",
      zIndex: 1000,
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    }}
  >
    ✅ Login Successful! Email Sent 📧
  </div>
)}

      <div
        style={{
          background: "white",
          padding: "35px",
          borderRadius: "15px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#0a6b4a", marginBottom: "10px" }}>
          Login
        </h1>
        <p style={{ textAlign: "center", color: "#666", marginBottom: "25px" }}>
          Pakistan International Airlines
        </p>

        <form onSubmit={handleLogin}>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "18px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />

          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "25px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              backgroundColor: loading ? "#ccc" : "#4CAF50",
              color: "white",
              fontSize: "1.1rem",
              fontWeight: "bold",
              border: "none",
              borderRadius: "10px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {error && (
          <p style={{ 
            color: "red", 
            marginTop: "15px", 
            fontWeight: "bold",
            textAlign: "center",
            backgroundColor: "#ffebee",
            padding: "10px",
            borderRadius: "5px"
          }}>
            ⚠️ {error}
          </p>
        )}

        {/* EMAIL CONFIRMATION */}
        {loggedIn && (
          <div
            style={{
              marginTop: "25px",
              padding: "15px",
              backgroundColor: "#f1f8f5",
              borderRadius: "10px",
              borderLeft: "4px solid #4CAF50",
              fontSize: "0.95rem",
              color: "black"
            }}
          >
            <p>
              <strong>To:</strong> {email}
            </p>
            <p>
              <strong>Subject:</strong> Login Successful
            </p>
            <p>
              Hello <strong>{email}</strong>,<br />
              You have successfully logged in on <strong>{new Date().toDateString()}</strong>.<br />
              A notification email has been sent to your account.
              <br />
              <br />
              ✈️ PIA Reservation Team
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;










