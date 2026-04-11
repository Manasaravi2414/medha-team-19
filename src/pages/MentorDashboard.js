import React from "react";

const candidateData = [
  { id: 1, name: "Aarav Sharma", track: "Frontend", status: "Needs Feedback", score: "84%" },
  { id: 2, name: "Priya Kapoor", track: "Backend", status: "Reviewed", score: "90%" },
  { id: 3, name: "Neha Patel", track: "Product", status: "Pending Review", score: "79%" }
];

function MentorDashboard() {
  return (
    <div className="container py-5">
      <div className="row g-4 mb-4">
        <div className="col-lg-8">
          <div className="hero-panel p-4 p-lg-5 h-100">
            <h1 className="display-6 fw-bold">Mentor Dashboard</h1>
            <p className="lead mb-0">
              Review student performance, identify weak areas, and guide candidates with fast actionable feedback.
            </p>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card content-card h-100">
            <div className="card-body">
              <h4 className="section-title">Mentor Summary</h4>
              <div className="d-flex justify-content-between mb-3">
                <span>Pending Reviews</span>
                <strong>6</strong>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Students Active</span>
                <strong>24</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span>Top Track</span>
                <strong>Frontend</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card content-card">
        <div className="card-body">
          <h4 className="section-title">Recent Candidate Reviews</h4>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Track</th>
                  <th>Status</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {candidateData.map((candidate) => (
                  <tr key={candidate.id}>
                    <td>{candidate.name}</td>
                    <td>{candidate.track}</td>
                    <td>{candidate.status}</td>
                    <td>{candidate.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MentorDashboard;
