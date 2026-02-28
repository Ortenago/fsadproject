import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2>🏠 GharValue</h2>

      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/submit-property">Submit Property</Link></li>
        <li><Link to="/idea-library">Idea Library</Link></li>
      </ul>

      <button className="logout-btn" onClick={logout}>
        Sign Out
      </button>
    </div>
  );
}

export default Sidebar;