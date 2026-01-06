import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api/requests";
import "./index.css";
import { InputBasic } from "../../components/ui/inputBasic";

export const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await loginUser(email, password);

      if (response.success) {
        navigate("/dashboard/");
      } else {
        setError("Incorrect email or password. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
      console.error("Sign in error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-card">
        <h1 className="page-title">Time Managers</h1>
        <form onSubmit={handleSubmit} className="signin-form">
          <div className="form-group">
            <InputBasic text="Email" placeholder="Ex: marie.dupont@example.com" value={email} setValue={setEmail} />
          </div>

          <div className="form-group">
            <InputBasic type="password" text="Password" placeholder="•••••••" value={password} setValue={setPassword} />
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <button
            type="submit"
            className="signin-button"
            disabled={!email || !password || loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="no-account">
            No Account ? <span>Ask to your managers</span>
          </p>
        </form>
      </div>
    </div>
  );
};