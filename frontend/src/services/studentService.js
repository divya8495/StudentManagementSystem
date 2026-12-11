
import axios from "axios";

const API_URL = "http://localhost:5000/api/students";

// Add a new student
export const addStudent = async (studentData) => {
  const response = await axios.post(
    `${API_URL}/add`,
    studentData
  );

  return response.data;
};

// Get all students
export const getStudents = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};


// Delete a student
export const deleteStudent = async (id) => {
  const response = await axios.delete(
    `${API_URL}/delete/${id}`
  );

  return response.data;
};


// Update an existing student
export const updateStudent = async (id, studentData) => {
  const response = await axios.put(
    `${API_URL}/update/${id}`,
    studentData
  );

  return response.data;
};
