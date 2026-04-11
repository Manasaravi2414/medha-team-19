const previousInterviews = [
  {
    id: 1,
    role: "Frontend Developer",
    date: "April 8, 2026",
    score: "89%",
    summary: "Strong explanation of React state management and component design.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: 2,
    role: "Backend Developer",
    date: "April 4, 2026",
    score: "83%",
    summary: "Good fundamentals with room to improve API design examples.",
    videoUrl: "https://www.w3schools.com/html/movie.mp4"
  },
  {
    id: 3,
    role: "Product Analyst",
    date: "March 29, 2026",
    score: "86%",
    summary: "Clear communication and structured business reasoning.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  }
];

const feedbackSummary = {
  communication: "Excellent pacing and clarity",
  technicalDepth: "Strong examples with relevant trade-offs",
  confidence: "Confident delivery with minor hesitation",
  note: "Focus next on quantifying outcomes and tightening final summaries."
};

export function getPreviousInterviews() {
  return previousInterviews;
}

export function getFeedbackSummary() {
  return feedbackSummary;
}
