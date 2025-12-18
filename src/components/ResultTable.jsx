import React from "react";

function ResultTable({ results }) {
  return (
    <div className="table-container">
      <h2>Student Results</h2>
      <table className="result-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Branch</th>
            <th>Total</th>
            <th>Percentage</th>
            <th>Grade</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {results.length > 0 ? (
            results.map((res) => (
              <tr key={res.id}>
                <td>{res.name}</td>
                <td>{res.rollNo}</td>
                <td>{res.branch}</td>
                <td>{res.total}</td>
                <td>{res.percentage.toFixed(2)}%</td>
                <td>{res.grade}</td>
                <td>{res.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ResultTable;
