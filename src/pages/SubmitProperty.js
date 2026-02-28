import Sidebar from "./components/Sidebar";

function SubmitProperty() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <h1>Submit Your Property</h1>

        <div className="form-card">
          <input placeholder="City" />
          <input placeholder="Locality" />
          <textarea placeholder="Full Address"></textarea>
          <input placeholder="Pin Code" />

          <button className="btn-primary">Next →</button>
        </div>
      </div>
    </div>
  );
}

export default SubmitProperty;