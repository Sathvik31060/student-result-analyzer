import React from "react";

function SummaryCards({ results }) {
  const totalStudents = results.length;
  const avgMarks =
    results.reduce((acc, cur) => acc + Number(cur.marks), 0) /
    (results.length || 1);

  return (
    <div className="summary-cards">
      <div className="card">
        <h3>Total Students</h3>
        <p>{totalStudents}</p>
      </div>
      <div className="card">
        <h3>Average Marks</h3>
        <p>{avgMarks.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default SummaryCards;
