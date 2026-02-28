import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-content">
          <h1>
            Unlock Your Home's <span>True Value</span>
          </h1>
          <p>
            Discover personalized improvements that increase your property's market value.
          </p>

          <Link to="/register">
            <button className="btn-primary-lg">
              Get Free Recommendations →
            </button>
          </Link>
        </div>
      </div>

      <div className="stats">
        <div><h2>₹12L+</h2><p>Avg Value Increase</p></div>
        <div><h2>5,000+</h2><p>Homes Improved</p></div>
        <div><h2>92%</h2><p>Satisfaction</p></div>
        <div><h2>150+</h2><p>Expert Partners</p></div>
      </div>
    </>
  );
}

export default Home;