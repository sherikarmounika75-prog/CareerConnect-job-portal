
// import React, { useState } from "react";
// import { useSearchParams } from "react-router-dom";

// import jobs from ".../Data/jobs";
// import JobCard from ".../Components/JobCard";

// import ".../Styles/Jobs.css";

// function Jobs() {

//   const [params] = useSearchParams();

//   const [search, setSearch] = useState(
//     params.get("q") || ""
//   );

//   const [location, setLocation] = useState("All");
//   const [type, setType] = useState("All");

//   const postedJobs =
//     JSON.parse(localStorage.getItem("postedJobs")) || [];

//   const allJobs = [...jobs, ...postedJobs];

//   const filteredJobs = allJobs.filter((job) => {

//     const searchText = search.toLowerCase();

//     const matchSearch =
//       `${job.role} ${job.company} ${job.location} ${job.skills.join(" ")}`
//         .toLowerCase()
//         .includes(searchText);

//     const matchLocation =
//       location === "All" || job.location === location;

//     const matchType =
//       type === "All" || job.type === type;

//     return matchSearch && matchLocation && matchType;
//   });

//   return (
//     <div className="jobs-page">

//       <div className="jobs-heading">

//         <span>FIND YOUR FUTURE</span>

//         <h1>Explore Jobs</h1>

//         <p>
//           Discover opportunities that match your skills.
//         </p>

//       </div>

//       <div className="filters">

//         <input
//           type="text"
//           placeholder="Search job, company or skill..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <select
//           value={location}
//           onChange={(e) => setLocation(e.target.value)}
//         >
//           <option value="All">All Locations</option>
//           <option value="Hyderabad">Hyderabad</option>
//           <option value="Bangalore">Bangalore</option>
//           <option value="Pune">Pune</option>
//           <option value="Chennai">Chennai</option>
//         </select>

//         <select
//           value={type}
//           onChange={(e) => setType(e.target.value)}
//         >
//           <option value="All">All Types</option>
//           <option value="Full Time">Full Time</option>
//           <option value="Part Time">Part Time</option>
//           <option value="Internship">Internship</option>
//           <option value="Remote">Remote</option>
//         </select>

//       </div>

//       <div className="result-heading">

//         <h3>Available Opportunities</h3>

//         <span>{filteredJobs.length} Jobs Found</span>

//       </div>

//       <div className="job-grid">

//         {filteredJobs.map((job) => (
//           <JobCard key={job.id} job={job} />
//         ))}

//       </div>

//       {filteredJobs.length === 0 && (
//         <div className="empty-state">
//           <h2>No Jobs Found</h2>
//           <p>Try changing your search or filters.</p>
//         </div>
//       )}

//     </div>
//   );
// }

// export default Jobs;






import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  FaSearch,
  FaMapMarkerAlt,
  FaBriefcase,
  FaFilter
} from "react-icons/fa";

import jobs from ".../Data/jobs";
import JobCard from ".../Components/JobCard";
import ".../Styles/Jobs.css";

function Jobs() {

  const [params] = useSearchParams();

  const [search, setSearch] = useState(params.get("q") || "");
  const [location, setLocation] = useState("All");
  const [type, setType] = useState("All");

  // Get recruiter posted jobs
  const postedJobs = (() => {
    try {
      const data = JSON.parse(localStorage.getItem("postedJobs"));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  })();

  // Combine jobs
  const allJobs = [...jobs, ...postedJobs];

  // Dynamic filters
  const locations = [
    ...new Set(allJobs.map(job => job.location).filter(Boolean))
  ];

  const jobTypes = [
    ...new Set(allJobs.map(job => job.type).filter(Boolean))
  ];

  // Search and filter
  const filteredJobs = allJobs.filter((job) => {

    const skills = Array.isArray(job.skills)
      ? job.skills.join(" ")
      : "";

    const details = `
      ${job.role || ""}
      ${job.company || ""}
      ${job.location || ""}
      ${skills}
      ${job.category || ""}
      ${job.description || ""}
    `.toLowerCase();

    const matchSearch = details.includes(
      search.toLowerCase().trim()
    );

    const matchLocation =
      location === "All" || job.location === location;

    const matchType =
      type === "All" || job.type === type;

    return matchSearch && matchLocation && matchType;
  });

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setLocation("All");
    setType("All");
  };

  return (
    <div className="jobs-page">

      {/* Hero Section */}

      <section className="jobs-hero">

        <div className="jobs-hero-content">

          <span className="jobs-tag">
            <FaBriefcase />
            FIND YOUR FUTURE
          </span>

          <h1>
            Explore Your <span>Dream Jobs</span>
          </h1>

          <p>
            Discover exciting career opportunities.
            Find the right job that matches your passion
            and skills.
          </p>

          <div className="jobs-header-stats">

            <div>
              <strong>{allJobs.length}+</strong>
              <span>Job Listings</span>
            </div>

            <div>
              <strong>{locations.length}</strong>
              <span>Locations</span>
            </div>

            <div>
              <strong>{jobTypes.length}</strong>
              <span>Job Types</span>
            </div>

          </div>

        </div>

        <div className="jobs-hero-decoration">

          <div className="jobs-decoration-icon">
            <FaSearch />
          </div>

          <span className="jobs-star">✦</span>
          <span className="jobs-star second-star">✧</span>

        </div>

      </section>

      {/* Filter Section */}

      <section className="jobs-filter-section">

        <div className="jobs-filter-heading">

          <div>
            <h2>Find Your Perfect Job</h2>
            <p>Search by job title, company or location.</p>
          </div>

          <FaFilter className="filter-heading-icon" />

        </div>

        <div className="jobs-filter-box">

          {/* Search */}

          <div className="jobs-search-input">

            <FaSearch />

            <input
              type="text"
              placeholder="Search jobs, companies or skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          {/* Location */}

          <div className="jobs-select">

            <FaMapMarkerAlt />

            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >

              <option value="All">All Locations</option>

              {locations.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}

            </select>

          </div>

          {/* Job Type */}

          <div className="jobs-select">

            <FaBriefcase />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >

              <option value="All">All Job Types</option>

              {jobTypes.map((jobType) => (
                <option key={jobType} value={jobType}>
                  {jobType}
                </option>
              ))}

            </select>

          </div>

          <button
            type="button"
            className="clear-filter-btn"
            onClick={clearFilters}
          >
            Clear
          </button>

        </div>

      </section>

      {/* Job Results */}

      <section className="jobs-results">

        <div className="jobs-results-heading">

          <div>
            <span className="results-label">
              CAREER OPPORTUNITIES
            </span>

            <h2>Available Opportunities</h2>
          </div>

          <div className="jobs-count">
            <FaBriefcase />
            {filteredJobs.length} Jobs Found
          </div>

        </div>

        {filteredJobs.length > 0 ? (

          <div className="job-grid">

            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))}

          </div>

        ) : (

          <div className="jobs-empty">

            <div className="empty-search-icon">
              <FaSearch />
            </div>

            <h2>No Jobs Found!</h2>

            <p>
              We couldn't find any matching jobs.
              Try another keyword or change your filters.
            </p>

            <button
              className="reset-jobs-btn"
              onClick={clearFilters}
            >
              Clear All Filters
            </button>

          </div>

        )}

      </section>

    </div>
  );
}

export default Jobs;




           