import { useState } from "react";
import api from "../api/axios";

export default function ApplicationForm({ onJobAdded }) {
  const [formData, setFormData] = useState({
    companyName: "",
    roleTitle: "",
    status: "APPLIED",
    location: "",
    salaryRange: "",
    jobUrl: "",
    appliedDate: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/jobs", formData);
      setFormData({
        companyName: "",
        roleTitle: "",
        status: "APPLIED",
        location: "",
        salaryRange: "",
        jobUrl: "",
        appliedDate: new Date().toISOString().split("T")[0],
        notes: "",
      });
      onJobAdded();
    } catch (err) {
      alert("Error adding job application");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>Add New Application</h3>
      <div style={styles.grid}>
        <input name="companyName" placeholder="Company Name *" value={formData.companyName} onChange={handleChange} required style={styles.input} />
        <input name="roleTitle" placeholder="Role Title *" value={formData.roleTitle} onChange={handleChange} required style={styles.input} />
        <select name="status" value={formData.status} onChange={handleChange} style={styles.input}>
          <option value="WISHLIST">WISHLIST</option>
          <option value="APPLIED">APPLIED</option>
          <option value="INTERVIEWING">INTERVIEWING</option>
          <option value="OFFER">OFFER</option>
          <option value="REJECTED">REJECTED</option>
        </select>
        <input name="location" placeholder="Location (e.g. Remote, Bangalore)" value={formData.location} onChange={handleChange} style={styles.input} />
        <input name="salaryRange" placeholder="Salary Range (e.g. 12-15 LPA)" value={formData.salaryRange} onChange={handleChange} style={styles.input} />
        <input type="date" name="appliedDate" value={formData.appliedDate} onChange={handleChange} style={styles.input} />
        <input name="jobUrl" placeholder="Job Link (URL)" value={formData.jobUrl} onChange={handleChange} style={styles.input} />
        <input name="notes" placeholder="Notes" value={formData.notes} onChange={handleChange} style={styles.input} />
      </div>
      <button type="submit" style={styles.button}>+ Add Job</button>
    </form>
  );
}

const styles = {
  form: { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", marginBottom: "24px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginTop: "12px" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px" },
  button: { marginTop: "14px", padding: "10px 20px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }
};