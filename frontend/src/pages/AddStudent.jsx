
import { useState } from "react";
import { addStudent } from "../services/studentService";

function AddStudent() {

  const [student, setStudent] = useState({
    name: "",
    age: "",
    course: "",
    email: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addStudent({
        ...student,
        age: Number(student.age)
      });

      setMessage("Student added successfully!");

      setStudent({
        name: "",
        age: "",
        course: "",
        email: ""
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to add student. Please try again."
      );
    }
  };

  return (
    <div className="container mt-5">
      <h2>Add New Student</h2>

      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Student Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={student.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            name="age"
            className="form-control"
            value={student.age}
            onChange={handleChange}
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
            value={student.course}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={student.email}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add Student
        </button>

      </form>
    </div>
  );
}

export default AddStudent;
