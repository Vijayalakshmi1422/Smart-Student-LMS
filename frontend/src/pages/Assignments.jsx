import { useEffect, useState } from "react";
import axios from "axios";

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [submitted, setSubmitted] = useState([]);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/assignments"
      );

      setAssignments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = (assignmentId) => {
    setSubmitted([...submitted, assignmentId]);

    alert("Assignment Submitted Successfully ✅");
  };

  return (
    <>
      <h1>📝 Assignments</h1>

      <div className="cards">
        {assignments.map((assignment) => (
          <div className="card" key={assignment._id}>
            <h2>{assignment.title}</h2>

            <p>{assignment.description}</p>

            <p>
              <strong>Due Date:</strong>{" "}
              {new Date(
                assignment.dueDate
              ).toLocaleDateString()}
            </p>

            <button
              onClick={() =>
                handleSubmit(assignment._id)
              }
              disabled={submitted.includes(
                assignment._id
              )}
            >
              {submitted.includes(
                assignment._id
              )
                ? "✅ Submitted"
                : "Submit Assignment"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Assignments;