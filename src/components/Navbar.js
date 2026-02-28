import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🏠 GharValue</div>

      <div className="nav-links">
        <Link to="/">Features</Link>
        <Link to="/">Success Stories</Link>
        <Link to="/idea-library">Idea Library</Link>
      </div>

      <div className="nav-actions">
        <Link to="/user-login">Sign In</Link>
        <Link to="/register" className="btn-primary">
          Get Started →
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;