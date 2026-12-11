
import { useState, useEffect } from "react";
import { getStudents } from "../services/studentService";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        console.log("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate total students
  const totalStudents = students.length;

  // Calculate unique courses
  const totalCourses = new Set(
    students.map((student) =>
      student.course.trim().toLowerCase()
    )
  ).size;

  return (
    <div className="container-fluid mt-4">

      <h2 className="fw-bold">
        Student Management System
      </h2>

      <p>Welcome to the Dashboard!</p>

      {loading ? (
        <h4>Loading dashboard...</h4>
      ) : (
        <div className="row mt-4">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h5>Total Students</h5>
              <h2>{totalStudents}</h2>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h5>Total Courses</h5>
              <h2>{totalCourses}</h2>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

export default Dashboard;
