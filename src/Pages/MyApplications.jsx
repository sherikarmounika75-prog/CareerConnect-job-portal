
import React from "react";

import { useAuth } from ".../Context/AuthContext";

function MyApplications() {

  const { user } = useAuth();

  const applications =
    JSON.parse(localStorage.getItem("applications")) || [];

  const myApplications = applications.filter(
    (app) => app.email === user.email
  );

  return (
    <div className="jobs-page">

      <div className="jobs-heading">
        <h1>My Applications</h1>
        <p>Track all your job applications here.</p>
      </div>

      {myApplications.length === 0 ? (

        <div className="empty-state">
          <h2>No Applications Yet</h2>
          <p>Start applying for jobs to see them here.</p>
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
  );
}

export default MyApplications;
