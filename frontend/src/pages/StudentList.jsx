
import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/studentService";
import { useNavigate } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [selectedStudentIds, setSelectedStudentIds] = useState([]);
  const navigate = useNavigate();

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await getStudents();
      setStudents(response);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Unable to fetch students");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Select or unselect a student
  const handleStudentSelection = (id) => {
    setSelectedStudentIds((previousIds) =>
      previousIds.includes(id)
        ? previousIds.filter((studentId) => studentId !== id)
        : [...previousIds, id]
    );
  };

  // Move selected students to Batches
  const handleMoveToBatch = () => {
    if (selectedStudentIds.length === 0) {
      alert("Please select students first!");
      return;
    }

    const existingIds = JSON.parse(
      localStorage.getItem("batchStudentIds") || "[]"
    );

    const updatedIds = [
      ...new Set([...existingIds, ...selectedStudentIds])
    ];

    localStorage.setItem(
      "batchStudentIds",
      JSON.stringify(updatedIds)
    );

    alert("Selected students moved to Batches successfully!");

    setSelectedStudentIds([]);
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);
      alert("Student deleted successfully!");
      setSelectedStudentIds((previousIds) =>
        previousIds.filter((studentId) => studentId !== id)
      );
      fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Unable to delete student");
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Student List</h2>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/add-student")}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add Student
        </button>
      </div>

      <button
        className="btn btn-success mb-3"
        onClick={handleMoveToBatch}
        disabled={selectedStudentIds.length === 0}
      >
        <i className="bi bi-collection me-2"></i>
        Move to Batches ({selectedStudentIds.length})
      </button>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Select</th>
              <th>Sl. No.</th>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student, index) => (
                <tr key={student._id}>
                  <td>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={selectedStudentIds.includes(student._id)}
                      onChange={() =>
                        handleStudentSelection(student._id)
                      }
                    />
                  </td>

                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.course}</td>
                  <td>{student.email}</td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(student._id)}
                    >
                      <i className="bi bi-trash"></i> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentList;
