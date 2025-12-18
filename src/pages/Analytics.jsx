import React from "react";
import SummaryCards from "../components/SummaryCards";

function Analytics({ results }) {
  if (!results || results.length === 0) {
    return <p>No student results available for analytics.</p>;
  }

  // Calculate some metrics
  const totalStudents = results.length;
  const passCount = results.filter((r) => r.status === "Pass").length;
  const failCount = totalStudents - passCount;

  const averagePercentage = (
    results.reduce((sum, r) => sum + Number(r.percentage), 0) / totalStudents
  ).toFixed(2);

  const averageSGPA = (
    results.reduce((sum, r) => sum + Number(r.sgpa), 0) / totalStudents
  ).toFixed(2);

  return (
    <div>
      <h1>Analytics</h1>

      {/* Summary Cards */}
      <SummaryCards
        results={results}
        totalStudents={totalStudents}
        passCount={passCount}
        failCount={failCount}
        averagePercentage={averagePercentage}
        averageSGPA={averageSGPA}
      />

      {/* Chart placeholder */}
      <div className="analytics-chart">
        <p>Chart placeholder (You can integrate chart.js or recharts here)</p>
      </div>

      {/* Optional: List of all student SGPA */}
      <div>
        <h3>Student SGPA List</h3>
        <table border="1" cellPadding="5" cellSpacing="0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>SGPA</th>
              <th>Grade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.rollNo}</td>
                <td>{r.sgpa}</td>
                <td>{r.grade}</td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Analytics;
