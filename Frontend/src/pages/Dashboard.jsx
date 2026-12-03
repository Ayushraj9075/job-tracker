import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import ApplicationForm from "../components/ApplicationForm";
import ApplicationList from "../components/ApplicationList";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";

  const fetchJobs = async () => {
    try {
      const res = await api.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const filteredJobs = filter === "ALL" ? jobs : jobs.filter((j) => j.status === filter);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h2>Welcome, {userName} 👋</h2>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </header>

      <main style={styles.main}>
        <ApplicationForm onJobAdded={fetchJobs} />

        <div style={styles.filterBar}>
          <h3>My Applications ({filteredJobs.length})</h3>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={styles.select}>
            <option value="ALL">All Statuses</option>
            <option value="WISHLIST">WISHLIST</option>
            <option value="APPLIED">APPLIED</option>
            <option value="INTERVIEWING">INTERVIEWING</option>
            <option value="OFFER">OFFER</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>

        <ApplicationList jobs={filteredJobs} onRefresh={fetchJobs} />
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" },
  header: { background: "#1e293b", color: "#fff", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  logoutBtn: { padding: "8px 16px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" },
  main: { maxWidth: "900px", margin: "24px auto", padding: "0 16px" },
  filterBar: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" },
  select: { padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e1" }
};