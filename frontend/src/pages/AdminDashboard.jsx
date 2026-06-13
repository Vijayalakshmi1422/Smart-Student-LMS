import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [students, setStudents] = useState(0);
  const [trainers, setTrainers] = useState(0);
  const [jobs, setJobs] = useState(0);

  useEffect(() => {
    fetchUsers();
    fetchJobs();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/users"
      );

      setStudents(
        res.data.filter(
          (user) => user.role === "student"
        ).length
      );

      setTrainers(
        res.data.filter(
          (user) => user.role === "trainer"
        ).length
      );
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

  return (
    <>
      <h1>🛡️ Admin Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>🎓 Total Students</h3>
          <p>{students}</p>
        </div>

        <div className="card">
          <h3>👨‍🏫 Total Trainers</h3>
          <p>{trainers}</p>
        </div>

        <div className="card">
          <h3>💼 Job Posts</h3>
          <p>{jobs}</p>
        </div>

        <div className="card">
          <h3>⚙️ System Status</h3>
          <p>Active ✅</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: "25px" }}>
        <h2>⚙️ System Administration</h2>

        <p>
          Currently managing
          <strong> {students}</strong> students,
          <strong> {trainers}</strong> trainers and
          <strong> {jobs}</strong> job opportunities
          across the platform.
        </p>
      </div>

      <div className="card" style={{ marginTop: "25px" }}>
        <h2>🔥 Recent Activity</h2>

        <ul>
          <li>
            🎓 Active Students:
            <strong> {students}</strong>
          </li>

          <li>
            👨‍🏫 Available Trainers:
            <strong> {trainers}</strong>
          </li>

          <li>
            💼 Active Job Posts:
            <strong> {jobs}</strong>
          </li>

          <li>
            ⚙️ LMS Status:
            <strong> Running Successfully ✅</strong>
          </li>
        </ul>
      </div>
    </>
  );
};

export default AdminDashboard;