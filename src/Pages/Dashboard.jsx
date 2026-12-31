
import React, { useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from ".../Context/AuthContext";
import jobs from ".../Data/jobs";

import ".../Styles/Dashboard.css";

function Dashboard() {

  const { user } = useAuth();

  const postedJobs =
    JSON.parse(localStorage.getItem("postedJobs")) || [];

  const [applications, setApplications] = useState(() => {
    return JSON.parse(localStorage.getItem("applications")) || [];
  });

  const myApplications = applications.filter(
    (app) => app.email === user.email
  );

  const myJobs = postedJobs.filter(
    (job) => job.email === user.email
  );

  const myApplicants = applications.filter(
    (app) =>
      myJobs.some((job) => job.id === app.jobId)
  );

  const updateStatus = (applicationId, newStatus) => {

    const updated = applications.map((app) =>
      app.id === applicationId
        ? { ...app, status: newStatus }
        : app
    );

    setApplications(updated);

    localStorage.setItem(
      "applications",
      JSON.stringify(updated)
    );
  };

  if (user.role === "seeker") {

    return (
      <div className="dashboard">

        <div className="dashboard-heading">

          <div>
            <span>JOB SEEKER</span>
            <h1>Welcome, {user.name}!</h1>
            <p>Manage your job search activity.</p>
          </div>

          <Link to="/jobs" className="primary-link">
            Explore Jobs
          </Link>

        </div>

        <div className="stats">

          <div className="stat-card">
            <h2>{jobs.length + postedJobs.length}</h2>
            <p>Available Jobs</p>
          </div>

          <div className="stat-card">
            <h2>{myApplications.length}</h2>
            <p>My Applications</p>
          </div>

          <div className="stat-card">
            <h2>
              {
                myApplications.filter(
                  (app) => app.status === "Selected"
                ).length
              }
            </h2>
            <p>Selected</p>
          </div>

        </div>

        <div className="dashboard-section">

          <div className="section-title">
            <h2>Recent Applications</h2>
            <Link to="/applications">View All</Link>
          </div>

          {myApplications.length === 0 ? (

            <div className="empty-state">
              <p>You haven't applied for any jobs yet.</p>
              <Link to="/jobs">Find Your First Job</Link>
            </div>

          ) : (

            myApplications.map((app) => (
              <div className="application-card" key={app.id}>

                <div>
                  <h3>{app.role}</h3>
                  <p>{app.company}</p>
                  <small>Applied on: {app.date}</small>
                </div>

                <span className={`status ${app.status.toLowerCase()}`}>
                  {app.status}
                </span>

              </div>
            ))

          )}

        </div>

      </div>
    );
  }

  return (
    <div className="dashboard">

      <div className="dashboard-heading">

        <div>
          <span>RECRUITER</span>
          <h1>Welcome, {user.name}!</h1>
          <p>Manage your job postings and applicants.</p>
        </div>

        <Link to="/post-job" className="primary-link">
          + Post a Job
        </Link>

      </div>

      <div className="stats">

        <div className="stat-card">
          <h2>{myJobs.length}</h2>
          <p>Posted Jobs</p>
        </div>

        <div className="stat-card">
          <h2>{myApplicants.length}</h2>
          <p>Total Applicants</p>
        </div>

        <div className="stat-card">
          <h2>
            {
              myApplicants.filter(
                (app) => app.status === "Selected"
              ).length
            }
          </h2>
          <p>Selected Candidates</p>
        </div>

      </div>

      <div className="dashboard-section">

        <h2>My Posted Jobs</h2>

        {myJobs.length === 0 ? (

          <div className="empty-state">
            <p>You haven't posted any jobs yet.</p>
            <Link to="/post-job">Post Your First Job</Link>
          </div>

        ) : (

          myJobs.map((job) => (
            <div className="application-card" key={job.id}>

              <div>
                <h3>{job.role}</h3>
                <p>{job.company} - {job.location}</p>
                <small>{job.salary} | {job.type}</small>
              </div>

              <Link to={`/jobs/${job.id}`}>
                View Job
              </Link>

            </div>
          ))

        )}

      </div>

      <div className="dashboard-section">

        <h2>Manage Applicants</h2>

        {myApplicants.length === 0 ? (

          <div className="empty-state">
            <p>No candidates have applied to your jobs yet.</p>
          </div>

        ) : (

          myApplicants.map((app) => (
            <div className="application-card" key={app.id}>

              <div>
                <h3>{app.candidateName}</h3>
                <p>{app.email}</p>
                <p>{app.role} - {app.company}</p>
                <small>Applied on: {app.date}</small>
              </div>

              <select
                value={app.status}
                onChange={(e) =>
                  updateStatus(app.id, e.target.value)
                }
              >
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Rejected">Rejected</option>
                <option value="Selected">Selected</option>
              </select>

            </div>
          ))

        )}

      </div>

    </div>
  );
}

export default Dashboard;
