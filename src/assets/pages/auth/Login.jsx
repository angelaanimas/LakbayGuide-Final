import "./Auth.css";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase.js";

export default function Login() {

  const [identifier, setIdentifier] = useState(""); // username OR email
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    try {
      // 🔥 NOTE: Firebase only supports email login
      await signInWithEmailAndPassword(auth, identifier, password);

      localStorage.setItem("user", identifier);
      window.location.href = "/";
    } catch (err) {
      setError("Invalid credentials.");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h2>Welcome Back</h2>

        {error && <div className="auth-error">{error}</div>}

        <input
          placeholder="Email"
          onChange={(e) => setIdentifier(e.target.value)}
        />

        <div className="password-wrapper">
          <input
            type={showPass ? "text" : "password"}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <span onClick={() => setShowPass(!showPass)}>👁️</span>
        </div>

        <button onClick={handleLogin}>Login</button>

        <div className="auth-links">
          <a href="/forgot">Forgot Password?</a>
        </div>

      </div>

    </div>
  );
}