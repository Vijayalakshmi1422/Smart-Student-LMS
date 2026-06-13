import { useEffect, useState } from "react";
import axios from "axios";

const TrainerDashboard = () => {
  const [courses, setCourses] = useState(0);
  const [assignments, setAssignments] = useState(0);
  const [students, setStudents] = useState(0);

  useEffect(() => {
    fetchCourses();
    fetchAssignments();
    fetchStudents();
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

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/users"
      );

      const studentCount = res.data.filter(
        (user) => user.role === "student"
      ).length;

      setStudents(studentCount);
    } catch (error) {
      console.log(error);
    }
  };

  const completion = Math.min(
    ((courses + assignments) / 10) * 100,
    100
  ).toFixed(0);

  return (
    <>
      <h1>👨‍🏫 Trainer Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>📚 Total Courses</h3>
          <p>{courses}</p>
        </div>

        <div className="card">
          <h3>📝 Assignments Created</h3>
          <p>{assignments}</p>
        </div>

        <div className="card">
          <h3>👨‍🎓 Total Students</h3>
          <p>{students}</p>
        </div>

        <div className="card">
          <h3>📈 Course Completion</h3>
          <p>{completion}%</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: "25px" }}>
        <h2>🚀 Trainer Panel</h2>

        <p>
          Currently managing
          <strong> {courses}</strong> courses,
          <strong> {assignments}</strong> assignments and
          monitoring
          <strong> {students}</strong> students.
        </p>
      </div>

      <div className="card" style={{ marginTop: "25px" }}>
        <h2>🔥 Recent Activity</h2>

        <ul>
          <li>
            📚 Total Courses Available:
            <strong> {courses}</strong>
          </li>

          <li>
            📝 Assignments Published:
            <strong> {assignments}</strong>
          </li>

          <li>
            👨‍🎓 Active Students:
            <strong> {students}</strong>
          </li>

          <li>
            📈 Course Completion Rate:
            <strong> {completion}%</strong>
          </li>
        </ul>
      </div>
    </>
  );
};

export default TrainerDashboard;