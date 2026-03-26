// SignupSuccess.jsx
import "./Auth.css";
import { useNavigate } from "react-router-dom";

export default function SignupSuccess() {

  const navigate = useNavigate();

  return (
    <div className="auth-page">

      <div className="auth-card center">

        <h2>🎉 Welcome to LakbayGuide!</h2>

        <p>Your account has been successfully created.</p>

        <button onClick={() => navigate("/login")}>
          Continue to Login →
        </button>

      </div>

    </div>
  );
}