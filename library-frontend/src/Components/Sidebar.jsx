// Components/Sidebar.jsx
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>

      <Link to="/dashboard/books">Books</Link>
      <Link to="/dashboard/users"> Users</Link>
    </div>
  );
};

export default Sidebar;
