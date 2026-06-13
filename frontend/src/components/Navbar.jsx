import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleProfile = () => {
    navigate("/profile");
  };

  return (
    <div className="navbar">
      <h2> Smart Student Learning & Placement Management System</h2>

      <div className="navbar-right">
        <FaUserCircle
          size={28}
          style={{ cursor: "pointer" }}
          onClick={handleProfile}
        />
      </div>
    </div>
  );
};

export default Navbar;