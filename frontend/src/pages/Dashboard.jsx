import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  LayoutDashboard,
  ClipboardList,
  LogOut,
  Plus,
  Search,
  Bell,
  Menu,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  Wrench,
  ChevronDown
} from "lucide-react";

import "../App.css";

function Dashboard() {
  const navigate = useNavigate();

  const [active, setActive] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Complaints");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = user.role || "student";

  useEffect(() => {
    const loadComplaints = async () => {
      try {
        const endpoint =
          ["staff", "admin"].includes(userRole) ? "/complaints" : "/complaints/my";
        const response = await API.get(endpoint);
        setComplaints(response.data.complaints);
      } catch (error) {
        setError(error.response?.data?.message || "Failed to load complaints");
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    loadComplaints();
  }, [navigate, userRole]);

  const filteredComplaints = complaints.filter((item) => {
    const matchesSearch = `${item.complaintId} ${item.title} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All Complaints" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: complaints.length,
    pending: complaints.filter((item) => item.status === "Pending").length,
    inProgress: complaints.filter((item) => item.status === "In Progress").length,
    resolved: complaints.filter((item) => item.status === "Resolved").length
  };

  const initials = (user.name || "User")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const updateStatus = async (complaintId, status) => {
    try {
      await API.patch(`/complaints/${complaintId}`, { status });
      setComplaints((current) =>
        current.map((item) =>
          item._id === complaintId ? { ...item, status } : item
        )
      );
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to update complaint");
    }
  };

  const deleteComplaint = async (complaintId) => {
    if (!window.confirm("Delete this complaint?")) return;

    try {
      await API.delete(`/complaints/${complaintId}`);
      setComplaints((current) =>
        current.filter((item) => item._id !== complaintId)
      );
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to delete complaint");
    }
  };

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Complaints", icon: ClipboardList }
  ];

  return (
    <div className="app-container">

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Wrench size={23} />
          </div>
          <div>
            <h2>CampusFix</h2>
            <span>SMART CAMPUS SOLUTIONS</span>
          </div>
        </div>

        <div className="menu-heading">MAIN MENU</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => setActive(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <AlertCircle size={20} />
            </div>
            <h4>Need assistance?</h4>
            <p>Contact your campus administrator for support.</p>
            <button>Get Help</button>
          </div>

          <button
              className="logout-button"
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }}>
           <LogOut size={18} />
           Logout
         </button>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            <Menu />
          </button>

          <div>
            <p className="breadcrumb">Pages / {active}</p>
            <h2>{active}</h2>
          </div>

          <div className="topbar-right">
            <button className="notification">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="profile">
              <div className="avatar">{initials}</div>
              <div>
                <h4>{user.name || "User"}</h4>
                <p>{user.role || "Student"}</p>
              </div>
              <ChevronDown size={17} />
            </div>
          </div>
        </header>

        <section className="dashboard-content">

          <div className="welcome-section">
            <div>
              <h1>Welcome back, {user.name || "User"}! 👋</h1>
              <p>Here's what's happening across your campus today.</p>
            </div>

            <button
              className="primary-button"
              onClick={() => navigate("/raise-complaint")}
            >
              <Plus size={19} />
              Raise Complaint
            </button>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon purple">
                  <FileText />
                </div>
                <span className="stat-label">Total Complaints</span>
              </div>
              <h2>{stats.total}</h2>
              <p>All reported complaints</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon orange">
                  <Clock />
                </div>
                <span className="stat-label">Pending</span>
              </div>
              <h2>{stats.pending}</h2>
              <p>Awaiting staff response</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon blue">
                  <Wrench />
                </div>
                <span className="stat-label">In Progress</span>
              </div>
              <h2>{stats.inProgress}</h2>
              <p>Currently being resolved</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon green">
                  <CheckCircle />
                </div>
                <span className="stat-label">Resolved</span>
              </div>
              <h2>{stats.resolved}</h2>
              <p>Successfully completed</p>
            </div>

          </div>

          <section className="complaints-section">

            <div className="section-header">
              <div>
                <h2>Recent Complaints</h2>
                <p>Monitor and manage campus complaints.</p>
              </div>

              <button className="view-all">
                View All
              </button>
            </div>

            <div className="table-toolbar">
              <div className="search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search complaints..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="filter-button"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter complaints by status"
              >
                <option>All Complaints</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Resolved</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>COMPLAINT ID</th>
                    <th>SUBJECT</th>
                    <th>CATEGORY</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>DATE</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredComplaints.map((item) => (
                    <tr key={item._id}>
                      <td className="complaint-id">{item.complaintId}</td>
                      <td className="complaint-title">{item.title}</td>
                      <td>{item.category}</td>

                      <td>
                        <span className={`badge ${item.priority.toLowerCase()}`}>
                          {item.priority}
                        </span>
                      </td>

                      <td>
                        {["staff", "admin"].includes(user.role) ? (
                          <select
                            className="status-select"
                            value={item.status}
                            onChange={(event) =>
                              updateStatus(item._id, event.target.value)
                            }
                            aria-label={`Update status for ${item.complaintId}`}
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                            <option>Rejected</option>
                          </select>
                        ) : (
                          <span
                            className={`badge ${item.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {item.status}
                          </span>
                        )}
                      </td>

                      <td>
                        {new Date(item.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        })}
                      </td>
                      <td>
                        {!["staff", "admin"].includes(user.role) && (
                          <button
                            className="delete-button"
                            onClick={() => deleteComplaint(item._id)}
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}

                  {loading && (
                    <tr>
                      <td colSpan="7" className="empty-state">
                        Loading complaints...
                      </td>
                    </tr>
                  )}

                  {!loading && filteredComplaints.length === 0 && (
                    <tr>
                      <td colSpan="7" className="empty-state">
                        No complaints found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </section>

          <footer>
            © 2026 CampusFix. Smart Campus Issue Resolution Platform.
          </footer>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;