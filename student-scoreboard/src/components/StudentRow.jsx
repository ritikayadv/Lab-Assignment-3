import { useState } from "react";

function StudentRow({ student, updateScore }) {
  const [newScore, setNewScore] = useState(student.score);

  const isPass = student.score >= 40;

  const handleSave = () => {
    updateScore(student.id, newScore);
  };

  return (
    <tr>
      <td>{student.name}</td>

      <td>{student.score}</td>

      <td className={isPass ? "pass" : "fail"}>
        {isPass ? "Pass" : "Fail"}
      </td>

      <td>
        <input
          type="number"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
        />

        <button onClick={handleSave}>Save</button>
      </td>
    </tr>
  );
}

export default StudentRow;