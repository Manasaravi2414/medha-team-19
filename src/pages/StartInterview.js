import React from "react";
import { Link } from "react-router-dom";
import VideoRecorder from "../components/VideoRecorder";

function StartInterview() {
  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card content-card h-100">
            <div className="card-body p-4">
              <h2 className="fw-bold mb-3">Start Interview</h2>
              <div className="question-box rounded-4 p-4 mb-4">
                <p className="text-uppercase text-primary fw-semibold small mb-2">Interview Question</p>
                <h4 className="mb-0">
                  Tell me about a challenging project you worked on and how you handled trade-offs during delivery.
                </h4>
              </div>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="border rounded-4 p-3 h-100">
                    <h6 className="fw-bold">Tips</h6>
                    <p className="small mb-0">Use the STAR format and keep your answer under 2 minutes.</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="border rounded-4 p-3 h-100">
                    <h6 className="fw-bold">Focus Area</h6>
                    <p className="small mb-0">Communication clarity, ownership, and technical decision-making.</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="border rounded-4 p-3 h-100">
                    <h6 className="fw-bold">Next Step</h6>
                    <p className="small mb-0">Upload the response and review the generated evaluation.</p>
                  </div>
                </div>
              </div>
              <Link to="/result" className="btn btn-outline-primary mt-4">
                View Sample Result
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <VideoRecorder />
        </div>
      </div>
    </div>
  );
}

export default StartInterview;
