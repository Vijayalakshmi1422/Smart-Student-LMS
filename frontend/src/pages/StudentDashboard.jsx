import { useEffect, useState } from "react";
import axios from "axios";

const StudentDashboard = () => {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const [courses, setCourses] = useState(0);
  const [assignments, setAssignments] = useState(0);
  const [jobs, setJobs] = useState(0);

  useEffect(() => {
    fetchCourses();
    fetchAssignments();
    fetchJobs();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/courses"
      );

      setCourses(res.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAssignments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/assignments"
      );

      setAssignments(res.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/jobs"
      );

      setJobs(res.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  const progress = Math.min(
    ((courses + assignments + jobs) / 10) * 100,
    100
  ).toFixed(0);

  return (
    <>
      <h1>🎓 Student Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>📚 Enrolled Courses</h3>
          <p>{courses}</p>
        </div>

        <div className="card">
          <h3>📝 Assignments</h3>
          <p>{assignments}</p>
        </div>

        <div className="card">
          <h3>💼 Available Jobs</h3>
          <p>{jobs}</p>
        </div>

        <div className="card">
          <h3>📈 Progress</h3>
          <p>{progress}%</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: "25px" }}>
        <h2>
          👋 Welcome {user.name || "Student"}
        </h2>

        <p>
          Welcome to your learning dashboard.
          Track courses, assignments, placement
          opportunities and monitor your overall
          progress from one place.
        </p>
      </div>

      <div className="card" style={{ marginTop: "25px" }}>
        <h2>🔥 Recent Activity</h2>

        <ul>
          <li>
            📚 Currently Available Courses:{" "}
            <strong>{courses}</strong>
          </li>

          <li>
            📝 Total Assignments:{" "}
            <strong>{assignments}</strong>
          </li>

          <li>
            💼 Placement Opportunities:{" "}
            <strong>{jobs}</strong>
          </li>

          <li>
            📈 Current Progress:{" "}
            <strong>{progress}%</strong>
          </li>
        </ul>
      </div>
    </>
  );
};

export default StudentDashboard;