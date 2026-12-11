
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">
        <i className="bi bi-mortarboard-fill me-2"></i>
        Student Management System
      </Link>

      <span className="text-white">
        Admin Panel
      </span>
    </nav>
  );
}

export default Navbar;
