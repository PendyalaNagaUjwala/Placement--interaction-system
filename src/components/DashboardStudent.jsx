import React, { useState } from "react";
import './DashboardStudent.css';

export default function DashboardStudent() {
  const [page, setPage] = useState("dashboard");
  const css = {
    page: {
      minHeight: "100vh",
      width: "100%",
      padding: "40px",
      background: "#eef1ff",
      fontFamily: "Poppins, sans-serif",
    },

    navbar: {
      background: "#fff",
      padding: "18px 30px",
      borderRadius: "18px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      width: "100%",
    },

    profile: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
    },

    avatar: {
      width: "46px",
      height: "46px",
      borderRadius: "50%",
      background: "#d4e0ff",
      color: "#3c57ff",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontWeight: "bold",
      fontSize: "20px",
    },

    cardsGrid: {
      marginTop: "35px",
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "25px",
      width: "100%",
    },

    statCard: {
      background: "#fff",
      padding: "30px",
      textAlign: "center",
      borderRadius: "20px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      width: "100%",
    },

    sectionTitle: {
      marginTop: "45px",
      marginBottom: "10px",
      fontSize: "28px",
      fontWeight: "600",
      color: "#333",
    },

    jobCard: {
      background: "#fff",
      borderRadius: "20px",
      padding: "25px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "15px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      width: "100%",
    },

    tag: {
      display: "inline-block",
      padding: "6px 14px",
      borderRadius: "16px",
      fontSize: "12px",
      marginTop: "6px",
      fontWeight: "bold",
    },

    applyBtn: {
      background: "#3c57ff",
      border: "none",
      padding: "12px 20px",
      borderRadius: "12px",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      fontSize: "15px",
    },

    backBtn: {
      background: "#dadada",
      padding: "12px 20px",
      borderRadius: "12px",
      border: "none",
      marginTop: "20px",
      cursor: "pointer",
      fontSize: "15px",
    },
  };

  // Job Data
  const jobs = [
    {
      title: "Full Stack Developer",
      company: "TechCorp",
      location: "Hyderabad",
      salary: "₹10–18 LPA",
      level: "High Demand",
      color: "#c4f8c4",
    },
    {
      title: "Data Analyst",
      company: "Insight Labs",
      location: "Bangalore",
      salary: "₹6–12 LPA",
      level: "Medium Demand",
      color: "#fff1a8",
    },
    {
      title: "Frontend Engineer",
      company: "UI Studio",
      location: "Remote",
      salary: "₹8–15 LPA",
      level: "Low Demand",
      color: "#ffc7c7",
    },
  ];

  return (
    <div className="student-root" style={css.page}>

      {/* NAVBAR */}
      <div style={css.navbar}>
        <h1 style={{ fontSize: "30px", fontWeight: "700" }}>Student Dashboard</h1>

        <div style={css.profile}>
          <div style={css.avatar}>M</div>
          <div>
            <p style={{ margin: 0, fontWeight: "600", fontSize: "15px" }}>Student</p>
            <p style={{ margin: 0, fontSize: "13px", color: "gray" }}>Student@gmail.com</p>
          </div>
        </div>
      </div>

      {/* DASHBOARD PAGE */}
      {page === "dashboard" && (
        <>
          {/* Stats Section */}
          <div style={css.cardsGrid}>
            <div style={css.statCard}>
              <h4 style={{ color: "gray" }}>Applications</h4>
              <p style={{ fontSize: "44px", fontWeight: "700", color: "#54c96d" }}>3</p>
            </div>

            <div style={css.statCard}>
              <h4 style={{ color: "gray" }}>Pending</h4>
              <p style={{ fontSize: "44px", fontWeight: "700", color: "#ffbf00" }}>1</p>
            </div>

            <div style={css.statCard}>
              <h4 style={{ color: "gray" }}>Success Rate</h4>
              <p style={{ fontSize: "44px", fontWeight: "700", color: "#3c57ff" }}>33%</p>
            </div>

            <div style={css.statCard}>
              <h4 style={{ color: "gray" }}>Notifications</h4>
              <p style={{ fontSize: "44px", fontWeight: "700", color: "#ff4d4d" }}>5</p>
            </div>
          </div>

          {/* Job Section */}
          <h2 style={css.sectionTitle}>Recommended Jobs</h2>

          {jobs.map((job, index) => (
            <div style={css.jobCard} key={index}>
              <div>
                <h3 style={{ fontSize: "22px", fontWeight: "600" }}>{job.title}</h3>
                <p style={{ color: "gray" }}>{job.company} • {job.location}</p>

                <span style={{ ...css.tag, background: job.color }}>{job.level}</span>

                <p style={{ color: "green", fontWeight: "600", marginTop: "10px" }}>
                  {job.salary}
                </p>
              </div>

              <button style={css.applyBtn} onClick={() => setPage("jobsList")}>
                View Jobs
              </button>
            </div>
          ))}
        </>
      )}

      {/* JOB LIST PAGE */}
      {page === "jobsList" && (
        <>
          <h2 style={css.sectionTitle}>All Jobs</h2>

          {jobs.map((job, i) => (
            <div key={i} style={css.jobCard}>
              <div>
                <h3>{job.title}</h3>
                <p>{job.company} • {job.location}</p>
                <p style={{ color: "green", marginTop: "10px" }}>{job.salary}</p>
              </div>

              <button style={css.applyBtn} onClick={() => setPage("apply")}>
                Apply
              </button>
            </div>
          ))}

          {/* Back Button */}
          <button style={css.backBtn} onClick={() => setPage("dashboard")}>
            Back
          </button>
        </>
      )}

      {/* APPLY PAGE */}
      {page === "apply" && (
        <>
          <h2 style={css.sectionTitle}>Job Application Form</h2>

          <div style={css.jobCard}>
            <div>
              <p style={{ fontWeight: "600", fontSize: "16px" }}>
                Submit your details to apply.
              </p>
            </div>

            <button style={css.applyBtn}>Submit</button>
          </div>

          <button style={css.backBtn} onClick={() => setPage("jobsList")}>
            Back to Jobs
          </button>
        </>
      )}
    </div>
  );
}