
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await register(name.trim(), email.trim(), password);
      setSuccess("Account created successfully! Redirecting to login...");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-layout">

        <section className="auth-brand-panel">
          <div className="auth-brand">
            <div className="auth-brand-icon">
              <Sparkles size={22} />
            </div>
            <span>AI TaskFlow</span>
          </div>

          <div className="auth-brand-content">
            <span className="auth-eyebrow">YOUR WORKSPACE, REIMAGINED</span>
            <h1>Make every day a productive one.</h1>
            <p>
              Bring your tasks, priorities, and ideas together.
              Build better habits and stay focused on what matters.
            </p>

            <div className="auth-benefits">
              <div><CheckCircle2 size={18} /> Organize your daily tasks</div>
              <div><CheckCircle2 size={18} /> Track your progress easily</div>
              <div><CheckCircle2 size={18} /> Plan smarter with AI assistance</div>
            </div>
          </div>

          <div className="auth-brand-footer">
            © 2026 AI TaskFlow. Stay focused. Get things done.
          </div>
        </section>

        <section className="auth-form-panel">
          <div className="auth-mobile-brand">
            <Sparkles size={20} /> AI TaskFlow
          </div>

          <div className="auth-form-wrapper">
            <div className="auth-heading">
              <span className="auth-overline">GET STARTED</span>
              <h2>Create your account</h2>
              <p>Join AI TaskFlow and take control of your work.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}
            {success && <div className="auth-success">{success}</div>}

            <form onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="register-name">Full name</label>
                <div className="auth-input-wrapper">
                  <UserRound size={18} />
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-email">Email address</label>
                <div className="auth-input-wrapper">
                  <Mail size={18} />
                  <input
                    id="register-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-password">Password</label>
                <div className="auth-input-wrapper">
                  <LockKeyhole size={18} />
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                className="auth-submit"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create Account"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-register">
              Already have an account? <Link to="/">Sign in</Link>
            </div>

            <div className="auth-form-footer">
              By creating an account, you agree to use AI TaskFlow responsibly.
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default Register;
