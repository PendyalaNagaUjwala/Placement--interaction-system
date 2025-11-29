import React, { useState, useEffect } from "react";
import "./DashboardEmployer.css";

export default function DashboardEmployer({ name, email, jobs }) {
  const storageKey = `pi_jobs_${(email || 'default').replace(/[^a-z0-9]/gi,'')}`;
  const [jobList, setJobList] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return jobs || [];
  }); // local state with persistence
  const [showForm, setShowForm] = useState(false);

  const [viewJob, setViewJob] = useState(null); // <-- NEW STATE

  const [newJob, setNewJob] = useState({
    title: "",
    department: "",
    applications: 0,
    date: "",
    satisfied: 0, // <-- satisfying candidates
  });

  const handleChange = (e) => {
    setNewJob({
      ...newJob,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newJob.title || !newJob.department || !newJob.date) {
      alert("Please fill all the fields");
      return;
    }
    // coerce numeric fields
    const prepared = {
      ...newJob,
      applications: Number(newJob.applications) || 0,
      satisfied: Number(newJob.satisfied) || 0,
    };

    setJobList((s) => [...s, prepared]);
    setShowForm(false);

    // Reset form
    setNewJob({
      title: "",
      department: "",
      applications: 0,
      satisfied: 0,
      date: "",
    });
  };

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(jobList)); }
    catch(e){ console.error('persist jobs failed', e); }
  }, [jobList, storageKey]);

  function handleDelete(index){
    if (!confirm('Delete this job posting?')) return;
    setJobList(s => s.filter((_,i) => i !== index));
  }

  function handleEdit(index){
    const target = jobList[index];
    setNewJob(target);
    setShowForm(true);
    // remove item first so submission will re-add it (simple edit flow)
    setJobList(s => s.filter((_, i) => i !== index));
  }

  return (
    <div className="dashboard-container">

      {/* Header */}
      <header className="dashboard-header">
        <h1 className="pms-title">Placement Management System</h1>
        <div className="user-info">
          <span className="user-name">{name}</span>
          <span className="user-email">{email}</span>
        </div>
      </header>

      {/* Dashboard Title */}
      <h2 className="dashboard-title">Employer Dashboard</h2>
      <p className="dashboard-subtitle">Manage job postings and review applications</p>

      {/* Stats Section */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">💼</div>
          <div className="stat-value">{jobList.length}</div>
          <div className="stat-label">Active Jobs</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">👥</div>
          <div className="stat-value">
            {jobList.reduce((sum, job) => sum + parseInt(job.applications), 0)}
          </div>
          <div className="stat-label">Total Applications</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon yellow">👁️</div>
          <div className="stat-value">2</div>
          <div className="stat-label">Pending Reviews</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon teal">✔️</div>
          <div className="stat-value">1</div>
          <div className="stat-label">Successful Hires</div>
        </div>
      </div>

      {/* Post New Job Button */}
      <div className="btn-area">
        <button className="post-btn" onClick={() => setShowForm(true)}>
          + Post New Job
        </button>
      </div>

      {/* Add Job Form Popup */}
      {showForm && (
        <div className="job-form-overlay">
          <div className="job-form-box">
            <h3>Add New Job</h3>

            <form onSubmit={handleSubmit}>

              <label>Job Title</label>
              <input
                type="text"
                name="title"
                value={newJob.title}
                onChange={handleChange}
                placeholder="Enter job title"
              />

              <label>Department</label>
              <input
                type="text"
                name="department"
                value={newJob.department}
                onChange={handleChange}
                placeholder="Enter department"
              />

              <label>Total Applicants</label>
              <input
                type="number"
                name="applications"
                value={newJob.applications}
                onChange={handleChange}
                placeholder="Total applied"
              />

              <label>Eligible / Satisfied Applicants</label>
              <input
                type="number"
                name="satisfied"
                value={newJob.satisfied}
                onChange={handleChange}
                placeholder="How many satisfy requirements"
              />

              <label>Posted Date</label>
              <input
                type="date"
                name="date"
                value={newJob.date}
                onChange={handleChange}
              />

              <div className="form-btns">
                <button type="submit" className="submit-job-btn">Add Job</button>

                <button
                  type="button"
                  className="cancel-job-btn"
                  onClick={() => { setShowForm(false); setNewJob({ title:'', department:'', applications:0, satisfied:0, date:'' }); }}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* VIEW JOB POPUP */}
      {viewJob && (
        <div className="job-form-overlay">
          <div className="job-form-box">
            <h3>Job Status & Report</h3>

            <p><strong>Job Title:</strong> {viewJob.title}</p>
            <p><strong>Department:</strong> {viewJob.department}</p>
            <p><strong>Total Applied:</strong> {viewJob.applications}</p>
            <p><strong>Satisfying Requirements:</strong> {viewJob.satisfied}</p>

            <div className="form-btns">
              <button
                className="cancel-job-btn"
                onClick={() => setViewJob(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Job Postings Section */}
      <h3 className="job-section-title">My Job Postings</h3>

      <div className="job-table">
        <div className="table-header">
          <span>Job Title</span>
          <span>Department</span>
          <span>Type</span>
          <span>Applications</span>
          <span>Status</span>
          <span>Posted</span>
          <span>Actions</span>
        </div>

        {jobList.map((job, index) => (
          <div key={index} className="table-row">
            <span>{job.title}</span>
            <span>{job.department}</span>
            <span>Full-time</span>
            <span>{job.applications}</span>
            <span className="status-tag">Active</span>
            <span>{job.date}</span>
            <span>
              <button className="view-btn" onClick={() => setViewJob(job)}>View</button>
              <button className="view-btn" onClick={() => handleEdit(index)} style={{marginLeft:8, background:'transparent', color:'#2b6cff', border:'1px solid rgba(33,53,71,0.08)'}}>Edit</button>
              <button className="view-btn" onClick={() => handleDelete(index)} style={{marginLeft:8, background:'linear-gradient(90deg,#ff6b6b,#ff8f8f)', color:'#fff', border:'none'}}>Delete</button>
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
