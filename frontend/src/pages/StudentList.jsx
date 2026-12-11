
import { useState, useEffect } from "react";

import {
  getStudents,
  deleteStudent,
  updateStudent
} from "../services/studentService";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    name: "",
    age: "",
    course: "",
    email: ""
  });

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.log("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);

      setStudents((previousStudents) =>
        previousStudents.filter(
          (student) => student._id !== id
        )
      );

      alert("Student deleted successfully!");
    } catch (error) {
      alert("Failed to delete student.");
    }
  };

  // Load existing details into edit form
  const handleEdit = (student) => {
    setEditingId(student._id);

    setEditForm({
      name: student.name,
      age: student.age,
      course: student.course,
      email: student.email
    });
  };

  // Handle changes in edit form
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // Update student
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateStudent(editingId, {
        ...editForm,
        age: Number(editForm.age)
      });

      alert("Student updated successfully!");

      setEditingId(null);
      await fetchStudents();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update student."
      );
    }
  };

  if (loading) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Student List</h2>

      {/* Edit Student Form */}
      {editingId && (
        <div className="card p-4 mb-4 shadow">
          <h4 className="mb-3">Edit Student</h4>

          <form onSubmit={handleUpdate}>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={editForm.name}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Age</label>
              <input
                type="number"
                name="age"
                className="form-control"
                value={editForm.age}
                onChange={handleEditChange}
                min="1"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Course</label>
              <input
                type="text"
                name="course"
                className="form-control"
                value={editForm.course}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={editForm.email}
                onChange={handleEditChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-success me-2">
              Update Student
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setEditingId(null)}
            >
              Cancel
            </button>

          </form>
        </div>
      )}

      {/* Student Table */}
      <table className="table table-bordered table-striped">

        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
                <td>{student.email}</td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(student._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No students found
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}

export default StudentList;
