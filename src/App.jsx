import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddResult from "./pages/AddResult";
import Analytics from "./pages/Analytics";

function App() {
  const [results, setResults] = useState([]); // shared state

  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route
            path="/add"
            element={<AddResult results={results} setResults={setResults} />}
          />
          <Route
            path="/analytics"
            element={<Analytics results={results} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
