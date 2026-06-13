import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (user?.role === "admin") {
      navigate("/admin-dashboard");
    } else if (user?.role === "trainer") {
      navigate("/trainer-dashboard");
    } else {
      navigate("/student-dashboard");
    }
  }, [navigate]);

  return <h2>Loading Dashboard...</h2>;
};

export default Dashboard;