
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar bg-dark">

      <h5 className="text-white mb-4">
        Menu
      </h5>

      <NavLink to="/" className="sidebar-link">
        <i className="bi bi-speedometer2 me-2"></i>
        Dashboard
      </NavLink>

      <NavLink to="/add-student" className="sidebar-link">
        <i className="bi bi-person-plus me-2"></i>
        Add Student
      </NavLink>

      <NavLink to="/students" className="sidebar-link">
        <i className="bi bi-people me-2"></i>
        Student List
      </NavLink>

    </div>
  );
}

export default Sidebar;
