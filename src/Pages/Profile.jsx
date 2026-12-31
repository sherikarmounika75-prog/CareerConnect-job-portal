
// import React from "react";

// import { useAuth } from ".../Context/AuthContext";

// function Profile() {

//   const { user } = useAuth();

//   if (!user) {
//     return <h2>Please login first.</h2>;
//   }

//   return (
//     <div className="auth-page">

//       <div className="auth-card profile-card">

//         <div className="profile-avatar">
//           {user.name.charAt(0).toUpperCase()}
//         </div>

//         <h1>My Profile</h1>

//         <h2>{user.name}</h2>

//         <p>
//           <strong>Email:</strong> {user.email}
//         </p>

//         <p>
//           <strong>Account Type:</strong>{" "}
//           {user.role === "seeker" ? "Job Seeker" : "Recruiter"}
//         </p>

//         <p>
//           <strong>Status:</strong> Active
//         </p>

//       </div>

//     </div>
//   );
// }

// export default Profile;

import React from "react";
import {
  FaUser,
  FaEnvelope,
  FaBriefcase,
  FaCheckCircle,
  FaEdit
} from "react-icons/fa";

import { useAuth } from ".../Context/AuthContext";
import ".../Styles/Profile.css";

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return <h2>Please Login First</h2>;
  }

  return (
    <div className="profile-page">

      <div className="profile-banner">
        <span>CAREERCONNECT ACCOUNT</span>
        <h1>My Profile</h1>
        <p>Manage your personal information and account details.</p>
      </div>

      <div className="profile-container">

        <div className="profile-card">

          <div className="profile-top">
            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <span className="profile-status">
              <FaCheckCircle /> Active
            </span>
          </div>

          <h2>{user.name}</h2>

          <p className="profile-role">
            {user.role === "seeker"
              ? "Job Seeker"
              : "Recruiter"}
          </p>

          <div className="profile-divider"></div>

          <div className="profile-details">

            <div className="profile-detail">
              <div className="profile-detail-icon">
                <FaUser />
              </div>

              <div>
                <span>Full Name</span>
                <strong>{user.name}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <div className="profile-detail-icon email-icon">
                <FaEnvelope />
              </div>

              <div>
                <span>Email Address</span>
                <strong>{user.email}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <div className="profile-detail-icon role-icon">
                <FaBriefcase />
              </div>

              <div>
                <span>Account Type</span>
                <strong>
                  {user.role === "seeker"
                    ? "Job Seeker"
                    : "Recruiter"}
                </strong>
              </div>
            </div>

          </div>

          <div className="profile-bottom">
            <span>
              <FaCheckCircle /> Account Verified Locally
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;
