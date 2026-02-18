import { useEffect, useState } from "react";
import { getAllUsers, updateUser } from "../services/userService";
import { useNavigate, useParams } from "react-router-dom";
import "./User.css";

const EditUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    getAllUsers().then(res => {
      const selectedUser = res.data.find(u => u.id === parseInt(id));
      setUser(selectedUser);
    });
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(id, user).then(() => navigate("/dashboard/users"));
  };

  return (
    <div className="user-form-container">
      <button className="back-btn" onClick={() => navigate("/dashboard/users")}>
        Back to User List
      </button>
      <h2>Edit User</h2>

      <form className="user-form" onSubmit={handleSubmit}>
        <input name="username" value={user.username || ""} onChange={handleChange} />
        <input name="email" value={user.email || ""} onChange={handleChange} />

        <select name="role" value={user.role || ""} onChange={handleChange}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditUser;
