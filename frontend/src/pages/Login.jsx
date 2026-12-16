
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";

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
    <main className="dev-login-page">

      <div className="dev-login-container">

        <header className="dev-login-header">
          <div className="dev-logo">TF</div>

          <div>
            <h1>TaskFlow</h1>
            <span>Personal workspace</span>
          </div>
        </header>

        <section className="dev-login-content">

          <div className="dev-login-heading">
            <span className="dev-overline">ACCOUNT ACCESS</span>
            <h2>Sign in</h2>
            <p>Enter your account details to continue.</p>
          </div>

          {error && (
            <div className="dev-login-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="dev-field">

              <label htmlFor="login-email">
                Email address
              </label>

              <div className="dev-input-box">
                <Mail size={17} />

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

            <div className="dev-field">

              <div className="dev-password-label">
                <label htmlFor="login-password">
                  Password
                </label>
              </div>

              <div className="dev-input-box">
                <LockKeyhole size={17} />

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
                  className="dev-password-toggle"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword
                    ? <EyeOff size={17} />
                    : <Eye size={17} />
                  }
                </button>
              </div>

            </div>

            <button
              type="submit"
              className="dev-submit-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

          </form>

          <div className="dev-register-link">
            New to TaskFlow?
            <Link to="/register">Create an account</Link>
          </div>

        </section>

        <footer className="dev-login-footer">
          <span>AI TaskFlow</span>
          <span>Secure account access</span>
        </footer>

      </div>

    </main>
  );
};

export default Login;
