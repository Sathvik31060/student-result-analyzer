export function calculateResult(marks) {
  const total = marks.reduce((sum, m) => sum + m, 0);
  const percentage = total / marks.length;
  let grade = "F";
  let status = "Fail";

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 50) grade = "D";

  if (percentage >= 50) status = "Pass";

  // Calculate SGPA (scale of 10)
  const sgpa = (percentage / 100) * 10;

  return { total, percentage, grade, status, sgpa: sgpa.toFixed(2), id: Date.now() };
}
