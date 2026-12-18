import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Sparkles,
  Wrench
} from "lucide-react";
import API from "../services/api";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
}

function Dashboard() {
  const navigate = useNavigate();
  const user = getStoredUser();
  const userRole = user.role || "student";
  const isStaff = ["staff", "admin"].includes(userRole);
  const [active, setActive] = useState("Overview");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const loadComplaints = async () => {
      try {
        const endpoint = isStaff ? "/complaints" : "/complaints/my";
        const response = await API.get(endpoint);
        setComplaints(response.data.complaints);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Couldn't load your reports. Please try again.");
        if (requestError.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    loadComplaints();
  }, [isStaff, navigate]);

  const filteredComplaints = complaints.filter((item) => {
    const searchText = `${item.complaintId} ${item.title} ${item.category}`.toLowerCase();
    const matchesSearch = searchText.includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === "All statuses" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      label: isStaff ? "Total reports" : "My reports",
      value: complaints.length,
      note: isStaff ? "Across the campus" : "Sent by you",
      icon: FileText,
      tone: "coral"
    },
    {
      label: "Needs attention",
      value: complaints.filter((item) => item.status === "Pending").length,
      note: "Waiting for a response",
      icon: Clock3,
      tone: "gold"
    },
    {
      label: "In progress",
      value: complaints.filter((item) => item.status === "In Progress").length,
      note: "Being worked on",
      icon: Wrench,
      tone: "blue"
    },
    {
      label: "Resolved",
      value: complaints.filter((item) => item.status === "Resolved").length,
      note: "Good news, all fixed",
      icon: CheckCircle2,
      tone: "green"
    }
  ];

  const initials = (user.name || "Campus User")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const updateStatus = async (complaintId, status) => {
    try {
      await API.patch(`/complaints/${complaintId}`, { status });
      setComplaints((current) =>
        current.map((item) => item._id === complaintId ? { ...item, status } : item)
      );
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Couldn't update this report.");
    }
  };

  const deleteComplaint = async (complaintId) => {
    if (!window.confirm("Delete this report? This can't be undone.")) return;

    try {
      await API.delete(`/complaints/${complaintId}`);
      setComplaints((current) => current.filter((item) => item._id !== complaintId));
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Couldn't delete this report.");
    }
  };

  const showReports = () => {
    setActive("My reports");
    setSidebarOpen(false);
    document.getElementById("reports-list")?.scrollIntoView({ behavior: "smooth" });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <button className="dashboard-brand" onClick={() => navigate("/dashboard")}>
          <span className="brand-mark"><Wrench size={19} /></span>
          <span>Campus<span className="brand-light">Fix</span></span>
        </button>

        <span className="sidebar-label">YOUR SPACE</span>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <button
            className={`dashboard-nav-item ${active === "Overview" ? "selected" : ""}`}
            onClick={() => {
              setActive("Overview");
              setSidebarOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <LayoutDashboard size={18} /> Overview
          </button>
          <button
            className={`dashboard-nav-item ${active === "My reports" ? "selected" : ""}`}
            onClick={showReports}
          >
            <ClipboardList size={18} /> {isStaff ? "All reports" : "My reports"}
            <span className="nav-count">{complaints.length}</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon"><CircleHelp size={17} /></div>
            <strong>Something urgent?</strong>
            <p>For immediate safety concerns, contact campus security directly.</p>
          </div>
          <button className="logout-button" onClick={logout}><LogOut size={17} /> Sign out</button>
          <span className="sidebar-version">CAMPUSFIX · STUDENT PORTAL</span>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <button
            className="dashboard-menu-toggle"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            <Menu size={21} />
          </button>
          <div className="topbar-context">
            <span>YOUR CAMPUS, MADE BETTER</span>
            <strong>{active}</strong>
          </div>
          <div className="user-menu">
            <div className="user-avatar">{initials}</div>
            <div className="user-details">
              <strong>{user.name || "Campus user"}</strong>
              <span>{userRole}</span>
            </div>
            <ChevronDown size={16} />
          </div>
        </header>

        <div className="dashboard-content">
          <section className="dashboard-hero">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> CAMPUS FIX-IT DESK</span>
              <h1>Hey, {user.name?.split(" ")[0] || "there"}.<br />Let's make things <span>better.</span></h1>
              <p>Spot something that needs attention? Send it our way and follow along as we get it sorted.</p>
              <button className="hero-action" onClick={() => navigate("/raise-complaint")}>
                <Plus size={18} /> Report an issue <ArrowUpRight size={17} />
              </button>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-art-sun" />
              <div className="hero-art-note note-a"><Wrench size={18} /><span>Fix it</span></div>
              <div className="hero-art-note note-b"><CheckCircle2 size={19} /><span>Done!</span></div>
              <div className="hero-art-window">
                <div className="hero-art-top"><i /><i /><i /></div>
                <div className="hero-art-landscape"><span /><i /><b /></div>
                <div className="hero-art-lines"><i /><i /><i /></div>
              </div>
              <span className="hero-art-star">✳</span>
              <span className="hero-art-spark">✦</span>
            </div>
            <div className="hero-tag"><Sparkles size={14} /> GOOD THINGS HAPPEN WHEN WE SPEAK UP</div>
          </section>

          {error && <div className="dashboard-error" role="alert">{error}</div>}

          <section className="stats-grid" aria-label="Complaint summary">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <article className="stat-card" key={stat.label}>
                  <div className={`stat-icon ${stat.tone}`}><Icon size={19} /></div>
                  <span className="stat-label">{stat.label}</span>
                  <div className="stat-value">{loading ? "—" : stat.value}</div>
                  <p>{stat.note}</p>
                </article>
              );
            })}
          </section>

          <section className="complaints-section" id="reports-list">
            <div className="section-header">
              <div>
                <span className="form-kicker">KEEP AN EYE ON IT</span>
                <h2>{isStaff ? "Campus reports" : "Your recent reports"}</h2>
                <p>Updates on the little things that make campus better.</p>
              </div>
              <button className="view-all" onClick={() => setStatusFilter("All statuses")}>
                All reports <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="table-toolbar">
              <label className="search-box">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search reports..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Search reports"
                />
              </label>
              <select
                className="filter-button"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter reports by status"
              >
                <option>All statuses</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Resolved</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="table-wrapper">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>REPORT</th>
                    <th>TYPE</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>REPORTED</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredComplaints.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <div className="table-report-title">{item.title}</div>
                        <span className="table-report-id">{item.complaintId}</span>
                      </td>
                      <td>{item.category}</td>
                      <td><span className={`badge ${item.priority.toLowerCase()}`}>{item.priority}</span></td>
                      <td>
                        {isStaff ? (
                          <select
                            className="status-select"
                            value={item.status}
                            onChange={(event) => updateStatus(item._id, event.target.value)}
                            aria-label={`Update status for ${item.complaintId}`}
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                            <option>Rejected</option>
                          </select>
                        ) : (
                          <span className={`badge ${item.status.toLowerCase().replace(" ", "-")}`}>
                            <i /> {item.status}
                          </span>
                        )}
                      </td>
                      <td>{new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                      })}</td>
                      <td>
                        {!isStaff && (
                          <button
                            className="delete-button"
                            onClick={() => deleteComplaint(item._id)}
                            aria-label={`Delete ${item.complaintId}`}
                          >
                            Remove
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {loading && (
                    <tr><td colSpan="6" className="empty-state">Gathering your reports...</td></tr>
                  )}
                  {!loading && filteredComplaints.length === 0 && (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        <div className="empty-state-art"><ClipboardList size={24} /></div>
                        <strong>{search || statusFilter !== "All statuses" ? "No matching reports" : "A clean slate. Nice."}</strong>
                        <p>{search || statusFilter !== "All statuses"
                          ? "Try another search or status filter."
                          : "When you spot something that needs fixing, it will show up here."}</p>
                        {!isStaff && !search && statusFilter === "All statuses" && (
                          <button className="empty-action" onClick={() => navigate("/raise-complaint")}>
                            <Plus size={16} /> Send your first report
                          </button>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 CAMPUSFIX</span>
            <span>BETTER CAMPUS, ONE FIX AT A TIME.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
