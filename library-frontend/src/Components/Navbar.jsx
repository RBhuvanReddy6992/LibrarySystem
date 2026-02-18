import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar-root">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          Digital Library
        </Link>

        <div className="navbar-actions">
          <Link className="nav-link" to="/signin">Sign In</Link>
          <Link className="nav-link signup" to="/signup">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
