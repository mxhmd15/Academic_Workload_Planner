import React, { useEffect, useMemo, useState } from "react";
import "../css/Dashboard.css";
import axios from "axios";

const Dashboard = () => {
  const [students, setStudents] = useState(0);
  const [admins, setAdmins] = useState(0);

  // REAL analytics from backend
  const [analytics, setAnalytics] = useState({
    avgWeeklyHours: 0,
    overloadedCount: 0,
    overloadThresholdHours: 20,
    topStressCourses: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    axios
      .get("http://localhost:3001/dashboard")
      .then((res) => {
        if (res.data?.ok) {
          setStudents(res.data.student ?? 0);
          setAdmins(res.data.admin ?? 0);

          if (res.data.analytics) {
            setAnalytics({
              avgWeeklyHours: res.data.analytics.avgWeeklyHours ?? 0,
              overloadedCount: res.data.analytics.overloadedCount ?? 0,
              overloadThresholdHours:
                res.data.analytics.overloadThresholdHours ?? 20,
              topStressCourses: res.data.analytics.topStressCourses ?? [],
            });
          }
        } else {
          setError("Failed to load dashboard data.");
        }
      })
      .catch((err) => {
        console.log(err);
        setError("Server error while loading dashboard.");
      })
      .finally(() => setLoading(false));
  }, []);

  // keep this useful metric
  const advisorRatio = useMemo(() => {
    return students > 0 ? (admins / students).toFixed(2) : "0.00";
  }, [students, admins]);

  return (
    <div className="advisor-dashboard">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Advisor Dashboard</h1>
          <p className="dash-subtitle">
            Anonymous, aggregate workload insights for the next 7 days.
          </p>
        </div>

        <div className="dash-actions">
          <button className="dash-btn" onClick={() => window.location.reload()}>
            Refresh
          </button>
        </div>
      </div>

      {loading && <div className="dash-banner">Loading dashboard…</div>}
      {error && <div className="dash-banner error">{error}</div>}

      {!loading && !error && (
        <>
          {/* KPI CARDS */}
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-label">Active Students</div>
              <div className="kpi-value">{students}</div>
              <div className="kpi-note">Registered accounts</div>
            </div>

            <div className="kpi-card">
              <div className="kpi-label">Advisors</div>
              <div className="kpi-value">{admins}</div>
              <div className="kpi-note">Advisor accounts (admin role)</div>
            </div>

            <div className="kpi-card">
              <div className="kpi-label">Avg Weekly Workload</div>
              <div className="kpi-value">{analytics.avgWeeklyHours}h</div>
              <div className="kpi-note">Avg est. hours per student (next 7 days)</div>
            </div>

            <div className="kpi-card highlight">
              <div className="kpi-label">Students Overloaded</div>
              <div className="kpi-value">{analytics.overloadedCount}</div>
              <div className="kpi-note">
                Threshold: {analytics.overloadThresholdHours}h (next 7 days)
              </div>
            </div>
          </div>

          {/* PANELS */}
          <div className="panel-grid">
            <div className="panel">
              <h2 className="panel-title">Quick Insights</h2>

              <div className="insight-row">
                <span>Advisor-to-student ratio</span>
                <strong>{advisorRatio}</strong>
              </div>

              <div className="insight-row">
                <span>Avg weekly workload</span>
                <strong>{analytics.avgWeeklyHours} hrs</strong>
              </div>

              <div className="insight-row">
                <span>Privacy</span>
                <strong>Anonymous / Aggregate</strong>
              </div>

              <p className="panel-hint">
                Metrics are computed from upcoming assignments (excluding “done”).
              </p>
            </div>

            <div className="panel">
              <h2 className="panel-title">Top Stress Courses</h2>

              {analytics.topStressCourses.length === 0 ? (
                <p className="panel-hint">
                  No upcoming assignments found in the next 7 days.
                </p>
              ) : (
                <div className="course-list">
                  {analytics.topStressCourses.map((c) => (
                    <div className="course-row" key={c.course}>
                      <div className="course-left">
                        <strong>{c.course}</strong>
                        <div className="course-meta">
                          Items: {c.assignmentCount}
                        </div>
                      </div>

                      <div className="course-right">
                        <span className="course-pill">
                          Avg diff {c.avgDifficulty}/5
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="panel-footer" style={{ marginTop: 12 }}>
                <span className="pill">Mongo Aggregation</span>
                <span className="pill">Role-based access</span>
                <span className="pill">Privacy-safe analytics</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
