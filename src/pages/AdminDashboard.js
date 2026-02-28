import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    return <h2>No admin logged in</h2>;
  }

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="admin-container">

      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="dashboard-card">
        <h3>Welcome Admin</h3>
        <p>Email: {user.email}</p>
      </div>

      <div className="dashboard-card">
        <h3>Admin Controls</h3>
        <p>Manage Users</p>
        <p>Add Recommendations</p>
      </div>

    </div>
  );
}

export default AdminDashboard;