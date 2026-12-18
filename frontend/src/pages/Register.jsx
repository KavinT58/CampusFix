import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, CircleHelp, UserRound, Wrench } from "lucide-react";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    department: "AI and Data Science"
  });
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
      const response = await API.post("/auth/register", formData);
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
    <main className="auth-page auth-page-register">
      <section className="auth-showcase">
        <Link className="brand-lockup" to="/login" aria-label="CampusFix home">
          <span className="brand-mark"><Wrench size={20} /></span>
          <span>Campus<span className="brand-light">Fix</span></span>
        </Link>

        <div className="showcase-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR CAMPUS, YOUR VOICE</span>
          <h1>Better days<br />start with <span>you.</span></h1>
          <p>Join your campus community and turn everyday problems into something we can solve together.</p>
        </div>

        <div className="sketch-board" aria-label="Illustration of the campus issue-fixing process">
          <div className="sketch-grid" />
          <div className="sketch-orbit orbit-one" />
          <div className="sketch-orbit orbit-two" />
          <div className="sketch-note note-one"><UserRound size={25} /><span>Your voice</span></div>
          <div className="sketch-note note-two"><Check size={25} /><span>Real progress</span></div>
          <div className="sketch-monitor">
            <div className="monitor-screen">
              <span className="screen-sun" />
              <span className="screen-hill hill-one" />
              <span className="screen-hill hill-two" />
              <span className="screen-caption">CAMPUS<br />TOGETHER</span>
            </div>
            <div className="monitor-neck" />
            <div className="monitor-base" />
          </div>
          <div className="sketch-spark spark-one">✳</div>
          <div className="sketch-spark spark-two">✦</div>
          <div className="sketch-caption">Notice something?<br />Help us make it better.</div>
        </div>

        <div className="showcase-footer">
          <span>BUILT FOR YOUR CAMPUS</span>
          <span className="footer-dots"><i /><i /><i /></span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-panel-top">
          <span className="student-pill"><span /> STUDENT PORTAL</span>
          <Link to="/login" className="auth-switch">Have an account? <strong>Sign in <ArrowRight size={14} /></strong></Link>
        </div>

        <div className="auth-form-wrap register-form-wrap">
          <div className="form-icon"><UserRound size={20} /></div>
          <span className="form-kicker">GET STARTED</span>
          <h2>Make your voice<br />part of the fix.</h2>
          <p className="form-intro">Create your student account to report and follow campus issues.</p>

          {error && <div className="form-alert" role="alert">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="register-name">Full name</label>
            <input
              id="register-name"
              type="text"
              name="name"
              placeholder="e.g. Alex Morgan"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              maxLength={80}
              required
            />

            <label htmlFor="register-email">Student email</label>
            <input
              id="register-email"
              type="email"
              name="email"
              placeholder="you@campus.edu"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="register-department">Department</label>
            <select
              id="register-department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option>AI and Data Science</option>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Electronics and Communication</option>
              <option>Mechanical Engineering</option>
              <option>Civil Engineering</option>
              <option>Other</option>
            </select>

            <label htmlFor="register-password">Create password</label>
            <input
              id="register-password"
              type="password"
              name="password"
              placeholder="At least 6 characters"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? "Creating your account..." : "Create student account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-support"><CircleHelp size={15} /> Your account is private to your campus community.</div>
        </div>

        <div className="auth-panel-footer">
          <span>© 2026 CAMPUSFIX</span>
          <span>ISSUES, MEET SOLUTIONS.</span>
        </div>
      </section>
    </main>
  );
}

export default Register;
