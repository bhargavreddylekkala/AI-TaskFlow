
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      await login(email.trim(), password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to sign in. Please check your details."
      );
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-layout">

        <section className="auth-brand-panel">
          <div className="auth-brand">
            <div className="auth-brand-icon">TF</div>
            <span>AI TaskFlow</span>
          </div>

          <div className="auth-brand-content">
            <span className="auth-eyebrow">
              <Sparkles size={15} /> YOUR WORKSPACE, SIMPLIFIED
            </span>

            <h1>
              Make room for
              <span> meaningful work.</span>
            </h1>

            <p>
              Bring your tasks, ideas and daily priorities together.
              Stay organised and keep moving forward.
            </p>

            <div className="auth-benefits">
              <div>
                <CheckCircle2 size={19} />
                <span>Keep all your tasks organised</span>
              </div>
              <div>
                <CheckCircle2 size={19} />
                <span>Track progress in one place</span>
              </div>
              <div>
                <CheckCircle2 size={19} />
                <span>Get a little help from AI</span>
              </div>
            </div>
          </div>

          <div className="auth-brand-footer">
            A clearer way to manage your day.
          </div>
        </section>

        <section className="auth-form-panel">
          <div className="auth-mobile-brand">
            <div className="auth-brand-icon">TF</div>
            <span>AI TaskFlow</span>
          </div>

          <div className="auth-form-wrapper">

            <div className="auth-heading">
              <span className="auth-overline">WELCOME BACK</span>
              <h2>Sign in to your account</h2>
              <p>Enter your details to access your workspace.</p>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="login-email">Email address</label>

                <div className="auth-input-wrapper">
                  <Mail size={18} />

                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="login-password">Password</label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={18} />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />
                    }
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                <span>{loading ? "Signing in..." : "Sign in"}</span>
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-register">
              Don't have an account?
              <Link to="/register">Create an account</Link>
            </div>

          </div>

          <footer className="auth-form-footer">
            <span>© 2026 AI TaskFlow</span>
            <span>Organise. Focus. Achieve.</span>
          </footer>
        </section>

      </div>
    </main>
  );
};

export default Login;
