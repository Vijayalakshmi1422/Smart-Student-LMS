import { useEffect, useState } from "react";
import axios from "axios";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/jobs"
      );

      setJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleApply = (jobId) => {
    setAppliedJobs([...appliedJobs, jobId]);

    alert("Job Applied Successfully ✅");
  };

  return (
    <>
      <h1>💼 Placement Opportunities</h1>

      <div className="cards">
        {jobs.map((job) => (
          <div className="card" key={job._id}>
            <h2>{job.role}</h2>

            <p>
              <strong>Company:</strong> {job.company}
            </p>

            <p>
              <strong>Location:</strong> {job.location}
            </p>

            <p>
              <strong>Salary:</strong> {job.salary}
            </p>

            <p>{job.description}</p>

            <button
              onClick={() => handleApply(job._id)}
              disabled={appliedJobs.includes(job._id)}
            >
              {appliedJobs.includes(job._id)
                ? "✅ Applied"
                : "Apply Now"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Jobs;