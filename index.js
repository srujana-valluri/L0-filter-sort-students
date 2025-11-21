function processStudents(students) {
  // Step 1: Filter students who scored above 60
  const filtered = students.filter((item) => item.marks > 60);

  // Step 2: Sort in descending order of marks
  const sorted = filtered.sort((a, b) => b.marks - a.marks);

  // Step 3: Map to extract only the names
  const names = sorted.map((item) => item.name);

  return names;
}

// Example data
const data = [
  { name: "Alice", marks: 58 },
  { name: "Bob", marks: 85 },
  { name: "Charlie", marks: 92 },
  { name: "David", marks: 45 },
  { name: "Emma", marks: 76 },
  { name: "Frank", marks: 63 },
  { name: "Grace", marks: 89 },
  { name: "Hannah", marks: 95 },
  { name: "Ian", marks: 54 },
  { name: "Jack", marks: 79 },
  { name: "Kate", marks: 67 },
  { name: "Leo", marks: 88 },
  { name: "Mia", marks: 91 },
  { name: "Nathan", marks: 72 },
  { name: "Olivia", marks: 82 }
];

console.log(processStudents(data));
