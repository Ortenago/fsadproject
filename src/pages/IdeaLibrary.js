import Sidebar from "./components/Sidebar";

function IdeaLibrary() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <h1>Idea Library</h1>

        <div className="idea-grid">
          <div className="idea-card">
            <h3>Modern Kitchen</h3>
            <p>₹1.5L - ₹3L</p>
          </div>

          <div className="idea-card">
            <h3>Balcony Garden</h3>
            <p>₹20K - ₹50K</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IdeaLibrary;