import { Link } from "react-router-dom";
import { FaHome, FaPlusCircle, FaMoon } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg px-4">
      <Link className="navbar-brand" to="/">
        React Blog
      </Link>

      <div className="ms-auto">

        <Link to="/" className="btn btn-outline-light me-2">
          <FaHome /> Home
        </Link>

        <Link to="/create" className="btn btn-success me-2">
          <FaPlusCircle /> Create
        </Link>

        <button className="btn btn-warning">
          <FaMoon />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;