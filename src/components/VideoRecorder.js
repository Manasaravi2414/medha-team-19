import React, { useMemo, useState } from "react";

function VideoRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  const statusText = useMemo(
    () => (isRecording ? "Recording in progress..." : "Recorder is idle"),
    [isRecording]
  );

  const handleStartRecording = () => {
    setIsRecording(true);
    setUploadMessage("");
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setUploadMessage("Recording stopped. Ready to upload.");
  };

  const handleUpload = () => {
    setUploadMessage("Demo upload successful. Your interview video is saved.");
  };

  return (
    <div className="card content-card h-100">
      <div className="card-body">
        <h4 className="section-title">Video Recorder</h4>
        <div className="rounded-4 bg-dark text-white d-flex align-items-center justify-content-center mb-3" style={{ minHeight: "220px" }}>
          <div className="text-center">
            <h5 className="mb-2">Camera Preview</h5>
            <p className="mb-0 text-white-50">{statusText}</p>
          </div>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <button
            type="button"
            className="btn btn-success"
            onClick={handleStartRecording}
            disabled={isRecording}
          >
            Start Recording
          </button>
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={handleStopRecording}
            disabled={!isRecording}
          >
            Stop Recording
          </button>
          <button type="button" className="btn btn-primary" onClick={handleUpload}>
            Upload Video
          </button>
        </div>
        {uploadMessage && <p className="mt-3 mb-0 text-success fw-semibold">{uploadMessage}</p>}
      </div>
    </div>
  );
}

export default VideoRecorder;
