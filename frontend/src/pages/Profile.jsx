import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("user")
    );

    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/Login");
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    setIsEditing(false);

    alert("Profile Updated Successfully!");
  };

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>👤 My Profile</h1>

      <div className="card">

        {isEditing ? (
          <>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
            />

            <br />
            <br />

            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
            />

            <br />
            <br />

            <button onClick={handleSave}>
              Save Profile
            </button>
          </>
        ) : (
          <>
            <h3>{user.name}</h3>

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Role:</strong> {user.role}
            </p>

            <p>
              <strong>Status:</strong> Active
            </p>

            <button
              onClick={() =>
                setIsEditing(true)
              }
            >
              Edit Profile
            </button>
          </>
        )}

        <br />
        <br />

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>
    </div>
  );
};

export default Profile;