import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import VideoPlayer from "../components/VideoPlayer";
import { getFeedbackSummary, getPreviousInterviews } from "../services/api";

function Dashboard() {
  const [interviews, setInterviews] = useState([]);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const previousInterviews = getPreviousInterviews();
    setInterviews(previousInterviews);
    setSelectedInterview(previousInterviews[0]);
    setFeedback(getFeedbackSummary());
  }, []);

  return (
    <div className="container py-5">
      <div className="dashboard-shell">
        <div className="row g-4">
          <div className="col-12 col-xl-7">
            <div className="hero-panel dashboard-hero p-4 p-lg-5 h-100">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                <div>
                  <p className="eyebrow-label text-white-50 mb-2">Student Workspace</p>
                  <h1 className="display-6 fw-bold">Student Dashboard</h1>
                  <p className="lead mb-4">
                    Track your mock interviews, replay recorded answers, and improve faster with focused feedback.
                  </p>
                </div>
                <div className="hero-badge">3 interviews this week</div>
              </div>
              <div className="d-flex gap-3 flex-wrap align-items-center">
                <Link to="/start-interview" className="btn btn-light btn-lg fw-semibold">
                  Start Mock Interview
                </Link>
                <span className="text-white-50">Next focus: clarity, confidence, and measurable impact</span>
              </div>
            </div>
          </div>

          <div className="col-12 col-xl-5">
            <div className="dashboard-stats-grid">
              <div className="card content-card stat-card">
                <div className="card-body">
                  <p className="stat-label">Completed Interviews</p>
                  <h3 className="stat-value">{interviews.length}</h3>
                  <span className="stat-note">Practice streak active this week</span>
                </div>
              </div>
              <div className="card content-card stat-card">
                <div className="card-body">
                  <p className="stat-label">Average Score</p>
                  <h3 className="stat-value">86%</h3>
                  <span className="stat-note">Trending upward across recent sessions</span>
                </div>
              </div>
              <div className="card content-card stat-card stat-card-accent">
                <div className="card-body">
                  <p className="stat-label">Next Goal</p>
                  <h3 className="stat-value">System Design</h3>
                  <span className="stat-note">Recommended based on your latest evaluations</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-xl-4">
            <div className="card content-card history-panel h-100">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <p className="eyebrow-label mb-2">Interview History</p>
                    <h4 className="section-title mb-0">Previous Interviews</h4>
                  </div>
                  <span className="history-count">{interviews.length}</span>
                </div>

                <div className="history-stack">
                  {interviews.map((interview) => (
                    <button
                      key={interview.id}
                      type="button"
                      className={`interview-history-card text-start ${
                        selectedInterview?.id === interview.id ? "active" : ""
                      }`}
                      onClick={() => setSelectedInterview(interview)}
                    >
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <strong>{interview.role}</strong>
                        <span className="score-pill">{interview.score}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2 small text-muted mb-2">
                        <span className="history-dot" />
                        <span>{interview.date}</span>
                      </div>
                      <p className="mb-0 text-muted">{interview.summary}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-xl-5">
            {selectedInterview && (
              <VideoPlayer
                title={`Replay: ${selectedInterview.role} Interview`}
                src={selectedInterview.videoUrl}
                summary={selectedInterview.summary}
                date={selectedInterview.date}
                score={selectedInterview.score}
              />
            )}
          </div>

          <div className="col-12 col-xl-3">
            <div className="card content-card feedback-panel h-100">
              <div className="card-body p-4">
                <div className="mb-4">
                  <p className="eyebrow-label mb-2">Evaluation</p>
                  <h4 className="section-title mb-0">Feedback Panel</h4>
                </div>

                {feedback && (
                  <>
                    <div className="feedback-metric">
                      <div className="small text-muted">Communication</div>
                      <strong>{feedback.communication}</strong>
                    </div>
                    <div className="feedback-metric">
                      <div className="small text-muted">Technical Depth</div>
                      <strong>{feedback.technicalDepth}</strong>
                    </div>
                    <div className="feedback-metric">
                      <div className="small text-muted">Confidence</div>
                      <strong>{feedback.confidence}</strong>
                    </div>
                    <div className="feedback-note">
                      <div className="small text-muted mb-2">Mentor Note</div>
                      <p className="mb-0">{feedback.note}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
