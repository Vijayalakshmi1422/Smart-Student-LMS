import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaBookOpen,
  FaTasks,
  FaBriefcase,
  FaUserGraduate,
} from "react-icons/fa";

const Sidebar = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const role = user?.role;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>🎓 LMS</h2>
        <p>Learning Platform</p>
      </div>

      <nav>
        <NavLink to="/dashboard">
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/courses">
          <FaBookOpen />
          <span>Courses</span>
        </NavLink>

        {/* Student & Trainer */}
        {(role === "student" ||
          role === "trainer") && (
          <NavLink to="/assignments">
            <FaTasks />
            <span>Assignments</span>
          </NavLink>
        )}

        {/* Student & Admin */}
        {(role === "student" ||
          role === "admin") && (
          <NavLink to="/jobs">
            <FaBriefcase />
            <span>Jobs Portal</span>
          </NavLink>
        )}

        <NavLink to="/profile">
          <FaUserGraduate />
          <span>Profile</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;