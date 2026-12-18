import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleHelp, ClipboardPenLine, Wrench } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

const initialForm = {
  title: "",
  description: "",
  category: "",
  priority: "Medium"
};

function RaiseComplaint() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setIsSuccess(false);

    try {
      await API.post("/complaints", formData);
      setMessage("Your report is in. The campus team can take it from here.");
      setIsSuccess(true);
      setFormData(initialForm);
      window.setTimeout(() => navigate("/dashboard"), 1400);
    } catch (requestError) {
      setMessage(
        requestError.response?.data?.message ||
          "Couldn't send your report. Check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="report-page">
      <header className="report-topbar">
        <Link className="brand-lockup report-brand" to="/dashboard">
          <span className="brand-mark"><Wrench size={19} /></span>
          <span>Campus<span className="brand-light">Fix</span></span>
        </Link>
        <Link className="report-back" to="/dashboard"><ArrowLeft size={16} /> Back to dashboard</Link>
      </header>

      <div className="report-content">
        <section className="report-intro">
          <span className="eyebrow"><span className="eyebrow-dot" /> LET'S GET IT SORTED</span>
          <h1>What's not<br />working <span>today?</span></h1>
          <p>Tell us what’s going on. We’ll make sure your campus team has the details to get started.</p>
          <div className="report-promise">
            <span className="promise-icon"><Check size={16} /></span>
            <span><strong>Every report matters.</strong><br />You can track updates from your dashboard.</span>
          </div>
          <div className="report-doodle" aria-hidden="true">
            <div className="doodle-circle"><ClipboardPenLine size={48} strokeWidth={1.4} /></div>
            <span className="doodle-star">✳</span>
            <span className="doodle-spark">✦</span>
            <span className="doodle-line" />
          </div>
        </section>

        <section className="report-card">
          <div className="report-card-heading">
            <div className="report-card-icon"><ClipboardPenLine size={20} /></div>
            <div>
              <span className="form-kicker">NEW CAMPUS REPORT</span>
              <h2>Give us the details</h2>
            </div>
          </div>
          <p className="report-card-copy">A little context helps the right team get on it sooner.</p>

          {message && (
            <div className={`form-alert ${isSuccess ? "form-success" : ""}`} role={isSuccess ? "status" : "alert"}>
              {message}
            </div>
          )}

          <form className="report-form" onSubmit={handleSubmit}>
            <label htmlFor="complaint-title">What needs fixing?</label>
            <input
              id="complaint-title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Projector in Room 204 won't turn on"
              maxLength={120}
              required
            />
            <span className="field-hint">Keep it short and easy to recognize.</span>

            <label htmlFor="complaint-description">Tell us a bit more</label>
            <textarea
              id="complaint-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Where is it? When did it start? Anything else that might help?"
              rows={5}
              maxLength={2000}
              required
            />
            <span className="field-hint char-count">{formData.description.length}/2000</span>

            <div className="report-form-grid">
              <div>
                <label htmlFor="complaint-category">Issue type</label>
                <select
                  id="complaint-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a category</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Network">Wi-Fi &amp; Network</option>
                  <option value="Classroom">Classroom</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Hostel">Hostel</option>
                  <option value="Water Supply">Water supply</option>
                  <option value="Other">Something else</option>
                </select>
              </div>
              <div>
                <label htmlFor="complaint-priority">How urgent?</label>
                <select
                  id="complaint-priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="Low">Low — when possible</option>
                  <option value="Medium">Medium — soon</option>
                  <option value="High">High — urgent</option>
                </select>
              </div>
            </div>

            <button className="auth-submit report-submit" type="submit" disabled={loading}>
              {loading ? "Sending your report..." : "Send campus report"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="report-privacy"><CircleHelp size={15} /> Your report is shared with authorized campus staff.</div>
        </section>
      </div>
      <footer className="report-footer">© 2026 CAMPUSFIX <span>BETTER CAMPUS, ONE FIX AT A TIME.</span></footer>
    </main>
  );
}

export default RaiseComplaint;
