import api from "../api/axios";

export default function ApplicationList({ jobs, onRefresh }) {
  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/jobs/${id}`, { status: newStatus });
      onRefresh();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try {
      await api.delete(`/jobs/${id}`);
      onRefresh();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  if (jobs.length === 0) {
    return <p style={{ textAlign: "center", color: "#64748b" }}>No job applications added yet.</p>;
  }

  return (
    <div style={styles.list}>
      {jobs.map((job) => (
        <div key={job.id} style={styles.card}>
          <div>
            <h3 style={{ margin: "0 0 4px 0" }}>{job.roleTitle} @ {job.companyName}</h3>
            <p style={styles.meta}>
              {job.location && `📍 ${job.location}  `}
              {job.salaryRange && `💰 ${job.salaryRange}  `}
              {job.appliedDate && `📅 ${job.appliedDate}`}
            </p>
            {job.notes && <p style={{ fontSize: "13px", color: "#475569", marginTop: "6px" }}>{job.notes}</p>}
            {job.jobUrl && (
              <a href={job.jobUrl} target="_blank" rel="noreferrer" style={{ fontSize: "13px", color: "#2563eb" }}>
                View Job Posting ↗
              </a>
            )}
          </div>
          <div style={styles.actions}>
            <select
              value={job.status}
              onChange={(e) => handleStatusChange(job.id, e.target.value)}
              style={styles.select}
            >
              <option value="WISHLIST">WISHLIST</option>
              <option value="APPLIED">APPLIED</option>
              <option value="INTERVIEWING">INTERVIEWING</option>
              <option value="OFFER">OFFER</option>
              <option value="REJECTED">REJECTED</option>
            </select>
            <button onClick={() => handleDelete(job.id)} style={styles.deleteBtn}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  list: { display: "flex", flexDirection: "column", gap: "12px" },
  card: { background: "#fff", padding: "18px", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" },
  meta: { fontSize: "13px", color: "#64748b", margin: 0 },
  actions: { display: "flex", gap: "10px", alignItems: "center" },
  select: { padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1", fontWeight: "bold" },
  deleteBtn: { padding: "8px 12px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }
};