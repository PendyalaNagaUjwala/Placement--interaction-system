import React, { useMemo, useState } from 'react';
import './DashboardOfficer.css';

export default function DashboardOfficer({ name = 'Officer', email = 'officer@example.com', stats = { students: 0, companies: 0, rate: 0, salary: '0' }, departments = [], companies = [] }) {
  const [year, setYear] = useState(new Date().getFullYear());
  const [exporting, setExporting] = useState(false);

  const totalPlacements = useMemo(() => companies.reduce((s, c) => s + (Number(c.placements) || 0), 0), [companies]);

  const companyPercentages = useMemo(() => {
    if (!totalPlacements) return companies.map(() => 0);
    return companies.map((c) => Math.round(((Number(c.placements) || 0) / totalPlacements) * 100));
  }, [companies, totalPlacements]);

  const rateNum = useMemo(() => {
    const raw = String(stats.rate || '0').replace('%', '');
    const n = Number(raw);
    return Number.isNaN(n) ? 0 : n;
  }, [stats.rate]);

  const toggleYear = () => setYear((y) => y === new Date().getFullYear() ? y - 1 : new Date().getFullYear());

  function exportReportCSV() {
    setExporting(true);
    const header = ['Company', 'Placements', 'AvgSalary'];
    const rows = companies.map(c => [c.name, c.placements, c.salary]);
    const csv = [header.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `placement-report-${year}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setTimeout(() => setExporting(false), 600);
  }

  return (
    <div className="officer-root">
      <header className="officer-header">
        <div className="title-block">
          <div className="title-left">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-ico" aria-hidden>
              <rect x="1" y="1" width="22" height="22" rx="6" fill="#E9F0FF" />
              <path d="M6 14L10 9l4 5 4-3" stroke="#3860ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <h1>Placement Officer Dashboard</h1>
              <div className="muted">{name} • {email}</div>
            </div>
          </div>

          <div className="actions">
            <button className="ghost-btn" onClick={toggleYear} aria-pressed="false">Year: {year}</button>
            <button className="primary-btn" onClick={exportReportCSV} disabled={exporting}>{exporting ? 'Exporting…' : 'Export Report'}</button>
          </div>
        </div>
      </header>

      <section className="overview">
        <div className="stats-cards">
          <div className="card stat">
            <div className="card-icon blue">👥</div>
            <div className="card-body">
              <div className="card-value">{stats.students}</div>
              <div className="card-label">Total Students</div>
            </div>
          </div>

          <div className="card stat">
            <div className="card-icon teal">🏢</div>
            <div className="card-body">
              <div className="card-value">{stats.companies}</div>
              <div className="card-label">Active Companies</div>
            </div>
          </div>

          <div className="card stat">
            <div className="card-icon amber">📈</div>
            <div className="card-body">
              <div className="card-value">{rateNum}%</div>
              <div className="card-label">Placement Rate</div>
            </div>
          </div>

          <div className="card stat">
            <div className="card-icon purple">💰</div>
            <div className="card-body">
              <div className="card-value">{stats.salary}</div>
              <div className="card-label">Average Salary</div>
            </div>
          </div>
        </div>

        <div className="charts-grid">
          <div className="chart cardio">
            <h4>Placement Rate</h4>
            <div className="donut-wrap">
              <svg viewBox="0 0 36 36" className="donut" aria-hidden>
                <circle className="donut-track" cx="18" cy="18" r="15.9155" fill="transparent" strokeWidth="4"></circle>
                <circle className="donut-segment" cx="18" cy="18" r="15.9155" fill="transparent" strokeWidth="4" strokeDasharray={`${rateNum}, 100`} strokeLinecap="round"></circle>
                <text x="18" y="20" className="donut-text">{rateNum}%</text>
              </svg>
            </div>
            <div className="donut-note muted">Students placed out of total applicants</div>
          </div>

          <div className="chart companies-card">
            <h4>Top companies & breakdown</h4>
            <div className="company-list">
              {companies.map((c, idx) => (
                <div key={idx} className="company-row">
                  <div className="company-meta">
                    <div className="company-name">{c.name}</div>
                    <div className="muted small">{c.placements} placements • Avg: {c.salary}</div>
                  </div>

                  <div className="company-percent">
                    <div className="bar-wrap" aria-hidden>
                      <div className="bar" style={{ width: `${companyPercentages[idx] || 0}%`, background: `linear-gradient(90deg, #67a7ff ${companyPercentages[idx] || 0}%, #e6f2ff 0)` }}></div>
                    </div>
                    <div className="percent-label">{companyPercentages[idx] || 0}%</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="muted small">Total placements across companies: {totalPlacements}</div>
          </div>
        </div>
      </section>

      <section className="dept-section">
        <h3>Department-wise placements</h3>
        <div className="dept-list">
          {departments.map((d, i) => {
            const pct = stats.students ? Math.round((d.count / stats.students) * 100) : 0;
            return (
              <div key={i} className="dept-row">
                <div className="dept-meta">
                  <div className="dept-name">{d.name}</div>
                  <div className="muted small">{d.count} students</div>
                </div>

                <div className="dept-bar-wrap">
                  <div className="dept-bar" style={{ width: `${pct}%` }}></div>
                </div>
                <div className="dept-pct">{pct}%</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}