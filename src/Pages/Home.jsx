
// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { FaArrowRight } from "react-icons/fa";

// import jobs from ".../Data/jobs";
// import JobCard from ".../Components/JobCard";
// import SearchBar from ".../Components/SearchBar";

// import ".../Styles/Home.css";

// function Home() {

//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   const postedJobs =
//     JSON.parse(localStorage.getItem("postedJobs")) || [];

//   const allJobs = [...jobs, ...postedJobs];

//   const featuredJobs = allJobs.slice(0, 3);

//   const handleSearch = (e) => {
//     e.preventDefault();

//     navigate(`/jobs?q=${encodeURIComponent(search)}`);
//   };

//   return (
//     <div className="home">

//       <section className="hero">

//         <div className="hero-content">

//           <span className="hero-tag">
//             YOUR CAREER STARTS HERE
//           </span>

//           <h1>
//             Find Your <span>Dream Job</span>
//             <br />
//             Today!
//           </h1>

//           <p>
//             Discover thousands of opportunities and
//             take the next step in your career.
//           </p>

//           <SearchBar
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onSubmit={handleSearch}
//           />

//           <p className="popular">
//             Popular: React Developer, Java Developer, Tester
//           </p>

//         </div>

//         <div className="hero-image">

//           <img
//             src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700"
//             alt="People working together"
//           />

//         </div>

//       </section>

//       <section className="featured">

//         <div className="section-heading">

//           <div>
//             <span>OPPORTUNITIES</span>
//             <h2>Featured Jobs</h2>
//           </div>

//           <Link to="/jobs">
//             View All <FaArrowRight />
//           </Link>

//         </div>

//         <div className="job-grid">

//           {featuredJobs.map((job) => (
//             <JobCard key={job.id} job={job} />
//           ))}

//         </div>

//         {featuredJobs.length === 0 && (
//           <p>No jobs available.</p>
//         )}

//       </section>

//       <section className="home-cta">

//         <h2>Ready to find your next opportunity?</h2>

//         <p>
//           Explore available jobs and take the next step.
//         </p>

//         <Link to="/jobs">
//           Explore Jobs
//         </Link>

//       </section>

//     </div>
//   );
// }

// export default Home;






import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  FaArrowRight,
  FaBriefcase,
  FaCheckCircle,
  FaCode,
  FaDatabase,
  FaLaptopCode,
  FaBug,
  FaRocket,
  FaUsers,
  FaSearch
} from "react-icons/fa";

import jobs from ".../Data/jobs";
import JobCard from ".../Components/JobCard";
import SearchBar from ".../Components/SearchBar";

import ".../Styles/Home.css";

function Home() {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const postedJobs =
    JSON.parse(localStorage.getItem("postedJobs")) || [];

  const allJobs = [...jobs, ...postedJobs];

  const featuredJobs = allJobs.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(`/jobs?q=${encodeURIComponent(search)}`);
  };

  const searchCategory = (category) => {
    navigate(`/jobs?q=${encodeURIComponent(category)}`);
  };

  return (
    <div className="home-page">

      {/* HERO SECTION */}

      <section className="home-hero">

        <div className="home-copy">

          <div className="home-eyebrow">
            <span className="live-dot"></span>
            YOUR NEXT OPPORTUNITY STARTS HERE
          </div>

          <h1>
            Discover Jobs.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p className="home-subtitle">
            Your dream career is just one click away.
            Explore opportunities, connect with companies
            and make your next career move with confidence.
          </p>

          {/* Search */}

          <div className="home-search">
            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onSubmit={handleSearch}
            />
          </div>

          {/* Popular Searches */}

          <div className="home-popular">
            <strong>Popular:</strong>

            <button onClick={() => searchCategory("React")}>
              React
            </button>

            <button onClick={() => searchCategory("Java")}>
              Java
            </button>

            <button onClick={() => searchCategory("Testing")}>
              Testing
            </button>

            <button onClick={() => searchCategory("SQL")}>
              SQL
            </button>
          </div>

          {/* Hero Buttons */}

          <div className="home-buttons">

            <Link to="/jobs" className="home-primary-btn">
              Explore Jobs <FaArrowRight />
            </Link>

            <Link to="/profile" className="home-secondary-btn">
              My Profile
            </Link>

          </div>

          {/* Small Highlights */}

          <div className="home-highlights">

            <span>
              <FaCheckCircle /> Easy Job Search
            </span>

            <span>
              <FaCheckCircle /> Simple Application
            </span>

          </div>

        </div>

        {/* IMAGE SECTION */}

        <div className="home-visual">

          <div className="home-image-background"></div>

          <div className="home-image-frame">

            <img
              src="https://images.unsplash.com/photo-1752650733352-aa3e47a1f3d6?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000"
              alt="Two professional women collaborating at a laptop in a modern office"
            />

            <div className="image-overlay">
              <span>GROW TOGETHER</span>
              <h3>Your Career, Your Story.</h3>
            </div>

          </div>

          {/* Floating Card 1 */}

          <div className="floating-card floating-top">

            <div className="floating-icon purple-icon">
              <FaBriefcase />
            </div>

            <div>
              <strong>Dream Big!</strong>
              <p>Explore new opportunities</p>
            </div>

          </div>

          {/* Floating Card 2 */}

          <div className="floating-card floating-bottom">

            <div className="floating-icon pink-icon">
              <FaCheckCircle />
            </div>

            <div>
              <strong>Career Growth</strong>
              <p>Your journey starts today</p>
            </div>

          </div>

          <div className="decor-circle circle-one"></div>
          <div className="decor-circle circle-two"></div>

          <div className="sparkle sparkle-one">✦</div>
          <div className="sparkle sparkle-two">✧</div>

        </div>

      </section>

      {/* QUICK BENEFITS */}

      <section className="home-benefits">

        <div className="benefit-item">
          <div className="benefit-icon purple-benefit">
            <FaSearch />
          </div>
          <div>
            <h3>Find Your Match</h3>
            <p>Search jobs based on your interests.</p>
          </div>
        </div>

        <div className="benefit-item">
          <div className="benefit-icon blue-benefit">
            <FaUsers />
          </div>
          <div>
            <h3>Connect with Companies</h3>
            <p>Discover opportunities from recruiters.</p>
          </div>
        </div>

        <div className="benefit-item">
          <div className="benefit-icon pink-benefit">
            <FaRocket />
          </div>
          <div>
            <h3>Grow Your Career</h3>
            <p>Take the next step towards success.</p>
          </div>
        </div>

      </section>

      {/* CATEGORY SECTION */}

      <section className="home-categories">

        <div className="home-section-heading">
          <span>EXPLORE OPPORTUNITIES</span>
          <h2>Find Jobs By Category</h2>
          <p>Choose your area of interest and explore jobs.</p>
        </div>

        <div className="category-grid">

          <button
            className="category-card"
            onClick={() => searchCategory("React")}
          >
            <div className="category-icon cat-purple">
              <FaLaptopCode />
            </div>
            <h3>Frontend Development</h3>
            <span>Explore Jobs <FaArrowRight /></span>
          </button>

          <button
            className="category-card"
            onClick={() => searchCategory("Java")}
          >
            <div className="category-icon cat-blue">
              <FaCode />
            </div>
            <h3>Java Development</h3>
            <span>Explore Jobs <FaArrowRight /></span>
          </button>

          <button
            className="category-card"
            onClick={() => searchCategory("Testing")}
          >
            <div className="category-icon cat-pink">
              <FaBug />
            </div>
            <h3>Software Testing</h3>
            <span>Explore Jobs <FaArrowRight /></span>
          </button>

          <button
            className="category-card"
            onClick={() => searchCategory("SQL")}
          >
            <div className="category-icon cat-orange">
              <FaDatabase />
            </div>
            <h3>Database Development</h3>
            <span>Explore Jobs <FaArrowRight /></span>
          </button>

        </div>

      </section>

      {/* FEATURED JOBS */}

      <section className="home-featured">

        <div className="home-section-heading featured-heading">

          <div>
            <span>HANDPICKED OPPORTUNITIES</span>
            <h2>Featured Jobs</h2>
            <p>Explore interesting opportunities for your career.</p>
          </div>

          <Link to="/jobs" className="view-all-btn">
            View All Jobs <FaArrowRight />
          </Link>

        </div>

        <div className="job-grid">

          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}

        </div>

        {featuredJobs.length === 0 && (
          <div className="empty-state">
            <h3>No Featured Jobs</h3>
            <p>Check back for new opportunities.</p>
          </div>
        )}

      </section>

      {/* HOW IT WORKS */}

      <section className="home-how">

        <div className="home-section-heading">
          <span>GET STARTED IN THREE STEPS</span>
          <h2>How CareerConnect Works</h2>
          <p>Your job search journey made simple.</p>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon step-purple">
              <FaUsers />
            </div>
            <h3>Create Your Account</h3>
            <p>
              Register your account and get started with CareerConnect.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon step-blue">
              <FaSearch />
            </div>
            <h3>Explore Opportunities</h3>
            <p>
              Search jobs, check details and find roles that suit you.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon step-pink">
              <FaRocket />
            </div>
            <h3>Apply & Grow</h3>
            <p>
              Apply for jobs and track your application progress.
            </p>
          </div>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="home-final-cta">

        <div className="cta-decoration">✦</div>

        <span>YOUR FUTURE IS WAITING</span>

        <h2>
          Make Your Next Career Move
          <br />
          <span>With Confidence!</span>
        </h2>

        <p>
          Discover opportunities and turn your career goals into reality.
        </p>

        <Link to="/jobs">
          Find Your Dream Job <FaArrowRight />
        </Link>

      </section>

      <div className="home-photo-credit">
        Hero image: <a
          href="https://unsplash.com/photos/two-women-collaborate-at-a-desk-in-an-office-vI5Q8JZ5hrA"
          target="_blank"
          rel="noreferrer"
        >
          Vitaly Gariev / Unsplash
        </a>
      </div>

    </div>
  );
}

export default Home;
