// Signup.jsx
import "./Auth.css";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../../firebase.js"; // ✅ FIXED (same source)
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";

export default function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  const validate = () => {
    if (!form.username) return "Username is required";

    if (!/^[a-zA-Z0-9_]{3,15}$/.test(form.username))
      return "Username must be 3–15 characters";

    if (!form.email.includes("@"))
      return "Enter a valid email";

    if (form.password.length < 8)
      return "Password must be at least 8 characters";

    if (!/\d/.test(form.password))
      return "Password must contain a number";

    if (form.password !== form.confirm)
      return "Passwords do not match";

    return "";
  };

const handleSignup = async () => {
  setError("");
  setLoading(true);

  const validationError = validate();
  if (validationError) {
    setError(validationError);
    setLoading(false);
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );

    // ✅ DO NOT BLOCK FLOW
    setDoc(doc(db, "users", userCredential.user.uid), {
      username: form.username,
      email: form.email
    }).catch((err) => console.log("Firestore error:", err));

    localStorage.setItem("user", form.username);
    localStorage.setItem("uid", userCredential.user.uid);

    navigate("/signupsuccess");

  } catch (err) {
    console.log(err);

    if (err.code === "auth/email-already-in-use") {
      setError("Email already registered");
    } else if (err.code === "auth/invalid-email") {
      setError("Invalid email format");
    } else {
      setError("Signup failed");
    }

    setLoading(false);
  }
};

  return (
    <div className="auth-page">

      <div className="auth-card signup">

        <h2>Create Account</h2>

        {error && <div className="auth-error">{error}</div>}

        <input
          placeholder="Username"
          onChange={(e) => handleChange("username", e.target.value)}
        />

        <input
          placeholder="Email"
          onChange={(e) => handleChange("email", e.target.value)}
        />

        <div className="password-wrapper">
          <input
            type={showPass ? "text" : "password"}
            placeholder="Password"
            onChange={(e) => handleChange("password", e.target.value)}
          />
          <span onClick={() => setShowPass(!showPass)}>👁️</span>
        </div>

        <input
          type="password"
          placeholder="Repeat Password"
          onChange={(e) => handleChange("confirm", e.target.value)}
        />

        <button onClick={handleSignup} disabled={loading}>
          {loading ? "Creating..." : "Sign Up"}
        </button>

      </div>

    </div>
  );
}