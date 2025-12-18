import React, { useState } from "react";
import { calculateResult } from "../utils/resultCalculator";

function StudentForm({ addResult }) {
  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    branch: "",
    subject1: "",
    subject2: "",
    subject3: "",
    subject4: "",
    subject5: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const marksArray = [
      Number(student.subject1),
      Number(student.subject2),
      Number(student.subject3),
      Number(student.subject4),
      Number(student.subject5)
    ];
    const resultData = calculateResult(marksArray);
    addResult({ ...student, ...resultData });
    setStudent({
      name: "",
      rollNo: "",
      branch: "",
      subject1: "",
      subject2: "",
      subject3: "",
      subject4: "",
      subject5: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student Result</h2>
      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={student.name}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="rollNo"
        placeholder="Roll Number"
        value={student.rollNo}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="branch"
        placeholder="Branch"
        value={student.branch}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="subject1"
        placeholder="Subject 1 Marks"
        value={student.subject1}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="subject2"
        placeholder="Subject 2 Marks"
        value={student.subject2}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="subject3"
        placeholder="Subject 3 Marks"
        value={student.subject3}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="subject4"
        placeholder="Subject 4 Marks"
        value={student.subject4}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="subject5"
        placeholder="Subject 5 Marks"
        value={student.subject5}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Result</button>
    </form>
  );
}

export default StudentForm;
