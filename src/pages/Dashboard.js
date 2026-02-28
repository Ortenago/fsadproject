import Sidebar from "./components/Sidebar";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <h1>Welcome back, {user?.name}</h1>

        <div className="cards">
          <div className="card">
            <h4>Estimated Value</h4>
            <h2>₹85L</h2>
          </div>

          <div className="card">
            <h4>Potential Gain</h4>
            <h2>₹10.2L</h2>
          </div>

          <div className="card">
            <h4>Improvements Done</h4>
            <h2>3 / 7</h2>
          </div>
        </div>

        <h2>Top Recommendations</h2>

        <div className="recommendation">
          <div>
            <h3>Modular Kitchen Upgrade</h3>
            <p>Cost: ₹1.8L</p>
          </div>
          <div>
            <p>Gain: ₹4.5L</p>
            <span className="badge">150% ROI</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;