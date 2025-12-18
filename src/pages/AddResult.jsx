import React from "react";
import StudentForm from "../components/StudentForm";

function AddResult({ results, setResults }) {
  const addResult = (student) => {
    setResults([...results, student]);
  };

  return (
    <div>
      <h2>Add Student Result</h2>
      <StudentForm addResult={addResult} />

      {results.length > 0 && (
        <div>
          <h3>All Results</h3>
          <table border="1" cellPadding="5" cellSpacing="0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Branch</th>
                <th>Sub1</th>
                <th>Sub2</th>
                <th>Sub3</th>
                <th>Sub4</th>
                <th>Sub5</th>
                <th>Total</th>
                <th>Percentage</th>
                <th>SGPA</th>
                <th>Grade</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((res) => (
                <tr key={res.id}>
                  <td>{res.name}</td>
                  <td>{res.rollNo}</td>
                  <td>{res.branch}</td>
                  <td>{res.subject1}</td>
                  <td>{res.subject2}</td>
                  <td>{res.subject3}</td>
                  <td>{res.subject4}</td>
                  <td>{res.subject5}</td>
                  <td>{res.total}</td>
                  <td>{res.percentage}</td>
                  <td>{res.sgpa}</td>
                  <td>{res.grade}</td>
                  <td>{res.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AddResult;
