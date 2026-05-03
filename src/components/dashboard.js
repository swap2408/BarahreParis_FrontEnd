// import React from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import "./dashboard.css";

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // If user data was passed from login
//   const user = location.state?.user || "Member";

//   const handleLogout = () => {
//     navigate("/", { replace: true });
//   };

//   return (
//     <div className="dashboard-container">
//       <header className="dashboard-header">
//         <h2>✝ St. Mary's Catholic Organization</h2>
//         <button onClick={handleLogout} className="logout-btn">
//           Logout
//         </button>
//       </header>

//       <div className="dashboard-content">
//         <h1>Welcome, {user} 🙏</h1>
//         <p>
//           May the Lord bless you and guide you in all your activities today.
//         </p>

//         <div className="dashboard-cards">
//           <div className="card">
//             <h3>📅 Upcoming Events</h3>
//             <p>View church events and community programs.</p>
//           </div>

//           <div className="card">
//             <h3>🙏 Prayer Requests</h3>
//             <p>Submit or view prayer intentions.</p>
//           </div>

//           <div className="card">
//             <h3>📖 Bible Readings</h3>
//             <p>Daily readings and reflections.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./dashboard.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Members from "./Members";
import  Church  from "./Church";
import Gawparivar from "./Gawparivar";
import StatsCards from "./StatCards";
const Dashboard = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState("home");
  const location = useLocation()
 const user = location.state?.user || "Member";
  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h4 className="sidebar-title">✝ {user}</h4>

        <ul className="menu">
          <li
            className={active === "dashboard" ? "active" : ""}
            onClick={() => setActive("dashboard")}
          >
            ⛪ Dashboard
          </li>
          <li
            className={active === "church" ? "active" : ""}
            onClick={() => setActive("church")}
          >
            ⛪ Church
          </li>
<li
            className={active === "members" ? "active" : ""}
            onClick={() => setActive("members")}
          >
            👥 Members
          </li>
          <li
            className={active === "gawpariwar" ? "active" : ""}
            onClick={() => setActive("gawpariwar")}
          >
            
            👨‍👩‍👧‍👦  Gavparivar
          </li>

          <li
            className={active === "prayers" ? "active" : ""}
            onClick={() => setActive("prayers")}
          >
            🙏 Prayer Requests
          </li>

          <li
            className={active === "readings" ? "active" : ""}
            onClick={() => setActive("readings")}
          >
            📖 Bible Readings
          </li>

          
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <header className="topbar">
          <h3>Bahare Paris</h3>
        </header>

        <div className="content-area">
          {active === "dashboard" && <StatsCards />}
          {active === "church" && <Church />}

          {active === "gawpariwar" && <Gawparivar />}
          {active === "readings" && <h2>Daily Bible Readings 📖</h2>}
          {active === "members" && <Members />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

