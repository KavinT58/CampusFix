import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function RaiseComplaint() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "Medium"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/complaints", formData);

      setMessage("Complaint submitted successfully!");

      setFormData({
        title: "",
        description: "",
        category: "",
        priority: "Medium"
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to submit complaint."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      padding: "40px 20px"
    }}>
      <div style={{
        maxWidth: "650px",
        margin: "auto",
        background: "white",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
      }}>
        <h2 style={{ color: "#1e293b", marginBottom: "10px" }}>
          Raise a Complaint
        </h2>

        <p style={{ color: "#64748b", marginBottom: "25px" }}>
          Report your campus issue. Our team will work to resolve it.
        </p>

        {message && (
          <p style={{
            padding: "12px",
            background: "#dcfce7",
            color: "#166534",
            borderRadius: "6px"
          }}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label>Complaint Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter complaint title"
            required
            style={inputStyle}
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your issue"
            rows="5"
            required
            style={inputStyle}
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select Category</option>
            <option value="Electrical">Electrical</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Classroom">Classroom</option>
            <option value="Network">Network</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Hostel">Hostel</option>
            <option value="Other">Other</option>
          </select>

          <label>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            style={buttonStyle}
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            ...buttonStyle,
            background: "#64748b",
            marginTop: "12px"
          }}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "20px",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  boxSizing: "border-box",
  fontSize: "15px"
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer"
};

export default RaiseComplaint;