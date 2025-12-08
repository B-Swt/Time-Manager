import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "../../store/slices/userDataSlice";

export const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const { token, user } = data.body;
        
        // Update Redux store
        dispatch(loginUser({ user, token }));
        
        if (rememberMe) {
          localStorage.setItem("token", token);
          localStorage.setItem("user", JSON.stringify(user));
        } else {
          sessionStorage.setItem("token", token);
          sessionStorage.setItem("user", JSON.stringify(user));
        }

        setSuccess(`Welcome back, ${user.firstName || user.email}!`);
        
        if (user.role === "manager") {
          navigate("/teams");
        } else {
          navigate("/dashboard/employee");
        }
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
    <>
      <style>{styles}</style>
      <div className="signin-container">
        <div className="signin-card">
          <h1 className="page-title">Time Managers</h1>
          <form onSubmit={handleSubmit} className="signin-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="your@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="signin-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
            <a href="/forgot-password" className="forgot-link">
              Forgot password?
            </a>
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
    </>
  );
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

  * {
    font-family: 'Inter', sans-serif;
    box-sizing: border-box;
  }

  body {
    background-color: #F9FAFB;
    margin: 0;
    padding: 0;
  }

  .signin-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }

  .signin-card {
    background: #ffffff;
    padding: 48px 40px;
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    width: 400px;
    text-align: center;
  }

  .page-title {
    font-size: 22px;
    font-weight: 500;
    color: #111827;
    text-decoration: underline;
    text-underline-offset: 6px;
    margin-bottom: 36px;
  }

  .signin-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: stretch;
  }

  .form-group {
    text-align: left;
  }

  .form-group label {
    font-size: 14px;
    color: #111827;
    margin-bottom: 4px;
    display: block;
  }

  .form-group input {
    width: 100%;
    padding: 14px 16px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    background-color: #f9fafb;
    font-size: 14px;
    color: #111827;
  }

  .form-group input:focus {
    outline: none;
    border-color: #111827;
    background-color: #ffffff;
  }

  .signin-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
  }

  .remember-me input {
    margin-right: 6px;
    accent-color: #111827;
  }

  .forgot-link {
    color: #4b5563;
    text-decoration: none;
  }

  .forgot-link:hover {
    text-decoration: underline;
  }

  .signin-button {
    background-color: #0f172a;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    padding: 14px 0;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
  }

  .signin-button:hover {
    background-color: #1e293b;
  }

  .signin-button:disabled {
    background-color: #cbd5e1;
    cursor: not-allowed;
    opacity: 0.6;
  }

  .error-message {
    background-color: #fee;
    color: #c33;
    padding: 12px;
    border-radius: 8px;
    font-size: 14px;
    text-align: center;
    border: 1px solid #fcc;
  }

  .success-message {
    background-color: #efe;
    color: #3c3;
    padding: 12px;
    border-radius: 8px;
    font-size: 14px;
    text-align: center;
    border: 1px solid #cfc;
  }

  .no-account {
    margin-top: 20px;
    font-size: 14px;
    color: #4b5563;
  }

  .no-account span {
    color: #0f172a;
    text-decoration: underline;
    cursor: pointer;
  }
`;