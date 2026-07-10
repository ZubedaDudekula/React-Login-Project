import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function login() {
    if (username === "" || password === "") {
      setMessage("Please fill all the fields.");
    } else if (username === "admin" && password === "123") {
      setMessage("Login Successful");
    } else {
      setMessage("Invalid Username or Password");
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#eef4ff",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <div
        style={{
          width: "320px",
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "black",
            marginBottom: "20px",
          }}
        >
          User Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #1976d2",
            boxSizing: "border-box",
          }}
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "12px",
            borderRadius: "6px",
            border: "1px solid #1976d2",
            boxSizing: "border-box",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "13px",
            marginBottom: "15px",
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />{" "}
            Show Password
          </label>

          <a
            href="#"
            style={{
              color: "#1976d2",
              textDecoration: "none",
            }}
          >
            Forgot Password?
          </a>
        </div>

        <div style={{ marginBottom: "18px", fontSize: "13px" }}>
          <label>
            <input type="checkbox" /> Remember Me
          </label>
        </div>

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          Login
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            color: message === "Login Successful" ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          {message}
        </p>

        <hr />

        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
          }}
        >
          Don't have an account?{" "}
          <a
            href="#"
            style={{
              color: "#1976d2",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

export default App;