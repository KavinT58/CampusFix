import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, CircleHelp, KeyRound, Wrench } from "lucide-react";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Can't reach CampusFix right now. Check that the server is running and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <Link className="brand-lockup" to="/login" aria-label="CampusFix home">
          <span className="brand-mark"><Wrench size={20} /></span>
          <span>Campus<span className="brand-light">Fix</span></span>
        </Link>

        <div className="showcase-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> CAMPUS, MADE BETTER</span>
          <h1>Small fixes.<br /><span>Big difference.</span></h1>
          <p>One place to report campus issues, follow progress, and help make your community work better.</p>
        </div>

        <div className="sketch-board" aria-label="Illustration of the campus issue-fixing process">
          <div className="sketch-grid" />
          <div className="sketch-orbit orbit-one" />
          <div className="sketch-orbit orbit-two" />
          <div className="sketch-note note-one"><Wrench size={25} /><span>Report it</span></div>
          <div className="sketch-note note-two"><Check size={25} /><span>We’re on it</span></div>
          <div className="sketch-monitor">
            <div className="monitor-screen">
              <span className="screen-sun" />
              <span className="screen-hill hill-one" />
              <span className="screen-hill hill-two" />
              <span className="screen-caption">ISSUE<br />RESOLVED</span>
            </div>
            <div className="monitor-neck" />
            <div className="monitor-base" />
          </div>
          <div className="sketch-spark spark-one">✳</div>
          <div className="sketch-spark spark-two">✦</div>
          <div className="sketch-caption">A better campus starts<br />with one good report.</div>
        </div>

        <div className="showcase-footer">
          <span>BUILT FOR YOUR CAMPUS</span>
          <span className="footer-dots"><i /><i /><i /></span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-panel-top">
          <span className="student-pill"><span /> STUDENT PORTAL</span>
          <Link to="/register" className="auth-switch">New here? <strong>Create account <ArrowRight size={14} /></strong></Link>
        </div>

        <div className="auth-form-wrap">
          <div className="form-icon"><KeyRound size={20} /></div>
          <span className="form-kicker">WELCOME BACK</span>
          <h2>Sign in to your<br />campus space.</h2>
          <p className="form-intro">Pick up where you left off. Your campus is counting on you.</p>

          {error && <div className="form-alert" role="alert">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Student email</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="you@campus.edu"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <div className="label-row">
              <label htmlFor="login-password">Password</label>
              <span className="secure-label"><KeyRound size={12} /> SECURE SIGN IN</span>
            </div>
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? "Signing you in..." : "Sign in"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-support"><CircleHelp size={15} /> Need help getting in? Contact your campus administrator.</div>
        </div>

        <div className="auth-panel-footer">
          <span>© 2026 CAMPUSFIX</span>
          <span>ISSUES, MEET SOLUTIONS.</span>
        </div>
      </section>
    </main>
  );
}

export default Login;
