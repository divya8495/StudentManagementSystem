
import { useEffect, useState } from "react";
import { getStudents } from "../services/studentService";

function Batches() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchBatchStudents = async () => {
      try {
        const response = await getStudents();

        const savedIds = JSON.parse(
          localStorage.getItem("batchStudentIds") || "[]"
        );

        const batchStudents = response.filter(
          (student) => savedIds.includes(student._id)
        );

        setStudents(batchStudents);
      } catch (error) {
        console.log("Error fetching batch students:", error);
      }
    };

    fetchBatchStudents();
  }, []);

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Batches</h2>

      <h5>
        Selected Students ({students.length})
      </h5>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Email</th>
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
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No students added to Batches yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Batches;
