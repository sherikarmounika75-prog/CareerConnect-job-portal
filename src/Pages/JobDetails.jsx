
import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import jobs from ".../Data/jobs";
import { useAuth } from ".../Context/AuthContext";
import ".../Styles/JobDetails.css";

function JobDetails() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const postedJobs =
    JSON.parse(localStorage.getItem("postedJobs")) || [];

  const allJobs = [...jobs, ...postedJobs];

  const job = allJobs.find(
    (item) => String(item.id) === id
  );

  const applyJob = () => {

    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "seeker") {
      alert("Only job seekers can apply.");
      return;
    }

    const applications =
      JSON.parse(localStorage.getItem("applications")) || [];

    const alreadyApplied = applications.some(
      (app) =>
        app.jobId === job.id &&
        app.email === user.email
    );

    if (alreadyApplied) {
      alert("You already applied for this job!");
      return;
    }

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      role: job.role,
      company: job.company,
      email: user.email,
      candidateName: user.name,
      recruiterEmail: job.email || "",
      status: "Applied",
      date: new Date().toLocaleDateString()
    };

    applications.push(newApplication);

    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );

    alert("Application submitted successfully!");

    navigate("/applications");
  };

  if (!job) {
    return (
      <div className="empty-state">
        <h2>Job Not Found</h2>
        <Link to="/jobs">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      <div className="details-card">

        <div className="company-logo">
          {job.company.charAt(0).toUpperCase()}
        </div>

        <h1>{job.role}</h1>

        <h3>{job.company}</h3>

        <div className="details-info">

          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Salary:</strong> {job.salary}</p>
          <p><strong>Experience:</strong> {job.experience}</p>
          <p><strong>Employment:</strong> {job.type}</p>

        </div>

        <hr />

        <h2>Job Description</h2>

        <p>{job.description}</p>

        <h2>Required Skills</h2>

        <div className="skills">

          {job.skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}

        </div>

        <button
          className="primary-btn"
          onClick={applyJob}
        >
          Apply Now
        </button>

      </div>

    </div>
  );
}

export default JobDetails;
