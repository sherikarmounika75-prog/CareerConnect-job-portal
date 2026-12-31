
// import React from "react";
// import { Link } from "react-router-dom";

// import {
//   FaMapMarkerAlt,
//   FaMoneyBillWave,
//   FaBriefcase
// } from "react-icons/fa";

// function JobCard({ job }) {

//   return (
//     <div className="job-card">

//       <div className="job-top">

//         <div className="company-logo">
//           {job.company.charAt(0).toUpperCase()}
//         </div>

//         <span className="job-type">
//           {job.type}
//         </span>

//       </div>

//       <h3>{job.role}</h3>

//       <p className="company-name">
//         {job.company}
//       </p>

//       <div className="job-info">

//         <span>
//           <FaMapMarkerAlt />
//           {job.location}
//         </span>

//         <span>
//           <FaMoneyBillWave />
//           {job.salary}
//         </span>

//         <span>
//           <FaBriefcase />
//           {job.experience}
//         </span>

//       </div>

//       <div className="skills">

//         {job.skills.map((skill, index) => (
//           <span key={index}>{skill}</span>
//         ))}

//       </div>

//       <Link
//         to={`/jobs/${job.id}`}
//         className="view-btn"
//       >
//         View Details
//       </Link>

//     </div>
//   );
// }

// export default JobCard;







import React from "react";
import { Link } from "react-router-dom";

import {
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaBriefcase
} from "react-icons/fa";

function JobCard({ job }) {

  return (
    <div className="job-card">

      <div className="job-top">

        <div className="company-logo">
          {job.company.charAt(0).toUpperCase()}
        </div>

        <span className="job-type">
          {job.type}
        </span>

      </div>

      <h3>{job.role}</h3>

      <p className="company-name">
        {job.company}
      </p>

      <div className="job-info">

        <span>
          <FaMapMarkerAlt />
          {job.location}
        </span>

        <span>
          <FaMoneyBillWave />
          {job.salary}
        </span>

        <span>
          <FaBriefcase />
          {job.experience}
        </span>

      </div>

      <div className="skills">

        {(job.skills || []).map((skill, index) => (
          <span key={index}>{skill}</span>
        ))}

      </div>

      <Link
        to={`/jobs/${job.id}`}
        className="view-btn"
      >
        View Details
      </Link>

    </div>
  );
}

export default JobCard;

