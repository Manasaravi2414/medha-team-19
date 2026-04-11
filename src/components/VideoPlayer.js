import React from "react";

function VideoPlayer({ src, title, summary, date, score }) {
  return (
    <div className="card content-card playback-card h-100">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
          <div>
            <p className="eyebrow-label mb-2">Video Playback</p>
            <h4 className="section-title mb-2">{title}</h4>
            {summary && <p className="text-muted mb-0">{summary}</p>}
          </div>
          <div className="playback-meta text-lg-end">
            {date && <div className="small text-muted mb-1">{date}</div>}
            {score && <span className="score-pill">{score}</span>}
          </div>
        </div>

        <video
          className="video-frame"
          controls
          poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
        >
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="playback-actions mt-3">
          <span className="small text-muted">
            Replay your response here to compare delivery, pacing, and structure against the feedback panel.
          </span>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
