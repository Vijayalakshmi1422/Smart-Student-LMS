import { useEffect, useState } from "react";
import axios from "axios";

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/courses"
      );

      setCourses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const enrollCourse = async (courseId) => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      await axios.post(
        "http://localhost:5000/api/enrollments",
        {
          studentId: user.id,
          courseId: courseId,
        }
      );

      alert("Course Enrolled Successfully!");
    } catch (error) {
      console.log(error);
      alert("Enrollment Failed");
    }
  };

  return (
    <>
      <h1>📚 Courses</h1>

      <div className="cards">
        {courses.map((course) => (
          <div className="card" key={course._id}>
            <h2>{course.title}</h2>

            <p>{course.description}</p>

            <br />

            <h4>👨‍🏫 {course.trainer}</h4>

            <h4>⏳ {course.duration}</h4>

            <button
              onClick={() =>
                enrollCourse(course._id)
              }
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Courses;