import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 75 },
    { id: 2, name: "Riya", score: 32 },
  ]);

  // Update student score
  const updateScore = (id, newScore) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? { ...student, score: Number(newScore) }
        : student
    );

    setStudents(updatedStudents);
  };

  // Add new student
  const addStudent = (name, score) => {
    const newStudent = {
      id: students.length + 1,
      name: name,
      score: Number(score),
    };

    setStudents([...students, newStudent]);
  };

  return (
    <div className="app">
      <Header />

      <AddStudentForm addStudent={addStudent} />

      <StudentTable
        students={students}
        updateScore={updateScore}
      />
    </div>
  );
}

export default App;