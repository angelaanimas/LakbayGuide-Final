import "./Auth.css";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../../firebase.js";

export default function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleReset = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent!");
    } catch (err) {
      alert("Error sending email.");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h2>Reset Password</h2>
        <p>Enter your email to reset password</p>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleReset}>Send Reset Link</button>

      </div>

    </div>
  );
}