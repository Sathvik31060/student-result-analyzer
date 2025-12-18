import React, { useState } from "react";
import StudentForm from "../components/StudentForm";
import ResultTable from "../components/ResultTable";
import SummaryCards from "../components/SummaryCards";

function Dashboard() {
  const [results, setResults] = useState([]);

  const addResult = (student) => {
    setResults([...results, student]);
  };

  return (
    <div>
      <SummaryCards results={results} />
      <StudentForm addResult={addResult} />
      <ResultTable results={results} />
    </div>
  );
}

export default Dashboard;
