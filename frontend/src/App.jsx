
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import StudentList from "./pages/StudentList";
import Batches from "./pages/Batches";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <div className="main-layout d-flex">

        <Sidebar />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/batches" element={<Batches />} />
          </Routes>
        </div>

      </div>
    </div>
  );
}

export default App;
