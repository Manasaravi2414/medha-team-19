import React from "react";

function InterviewResult() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card content-card">
            <div className="card-body p-4 p-lg-5">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                  <h2 className="fw-bold mb-1">Interview Result</h2>
                  <p className="text-muted mb-0">Frontend Developer Mock Interview</p>
                </div>
                <span className="badge text-bg-success fs-6 px-3 py-2">Score: 88%</span>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <div className="border rounded-4 p-3">
                    <div className="small text-muted">Communication</div>
                    <strong>Clear and concise</strong>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="border rounded-4 p-3">
                    <div className="small text-muted">Problem Solving</div>
                    <strong>Strong structure</strong>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="border rounded-4 p-3">
                    <div className="small text-muted">Confidence</div>
                    <strong>Needs slight improvement</strong>
                  </div>
                </div>
              </div>

              <h5 className="fw-bold">Detailed Feedback</h5>
              <p>
                You explained the project context well and showed strong ownership. Your answer would be even better
                with more measurable impact and a clearer explanation of how you prioritized trade-offs.
              </p>

              <h5 className="fw-bold">Recommended Practice</h5>
              <p className="mb-0">
                Practice answering follow-up questions on architecture decisions, stakeholder management, and results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewResult;
