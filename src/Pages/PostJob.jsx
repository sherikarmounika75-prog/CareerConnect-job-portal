
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from ".../Context/AuthContext";

function PostJob() {

  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    company: "",
    role: "",
    location: "",
    salary: "",
    type: "Full Time",
    experience: "Fresher",
    description: "",
    skills: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const postedJobs =
      JSON.parse(localStorage.getItem("postedJobs")) || [];

    const newJob = {
      ...form,
      id: Date.now(),
      email: user.email,
      category: "Other",

      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)
    };

    postedJobs.push(newJob);

    localStorage.setItem(
      "postedJobs",
      JSON.stringify(postedJobs)
    );

    alert("Job posted successfully!");

    navigate("/dashboard");

  };

  return (
    <div className="auth-page">

      <form
        className="auth-card post-job-form"
        onSubmit={handleSubmit}
      >

        <h1>Post a Job</h1>

        <p>Find the right candidate for your company.</p>

        <label>Company Name</label>

        <input
          name="company"
          placeholder="Enter company name"
          value={form.company}
          onChange={handleChange}
          required
        />

        <label>Job Title</label>

        <input
          name="role"
          placeholder="Example: React Developer"
          value={form.role}
          onChange={handleChange}
          required
        />

        <label>Location</label>

        <input
          name="location"
          placeholder="Enter job location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <label>Salary</label>

        <input
          name="salary"
          placeholder="Example: 4 - 6 LPA"
          value={form.salary}
          onChange={handleChange}
          required
        />

        <label>Job Type</label>

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option>Full Time</option>
          <option>Part Time</option>
          <option>Internship</option>
          <option>Remote</option>
        </select>

        <label>Experience</label>

        <select
          name="experience"
          value={form.experience}
          onChange={handleChange}
        >
          <option>Fresher</option>
          <option>0-1 Years</option>
          <option>1-3 Years</option>
          <option>3+ Years</option>
        </select>

        <label>Required Skills</label>

        <input
          name="skills"
          placeholder="Java, React, SQL"
          value={form.skills}
          onChange={handleChange}
          required
        />

        <label>Job Description</label>

        <textarea
          name="description"
          placeholder="Write job description..."
          value={form.description}
          onChange={handleChange}
          rows="5"
          required
        />

        <button type="submit" className="primary-btn">
          Publish Job
        </button>

      </form>

    </div>
  );
}

export default PostJob;
