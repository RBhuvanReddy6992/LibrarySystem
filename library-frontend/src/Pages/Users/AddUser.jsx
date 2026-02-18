import { useState } from "react";
import { addUser } from "../Services/userService";
import { useNavigate } from "react-router-dom";
import "./User.css";

const AddUser = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "USER",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser(user).then(() => navigate("/dashboard/users"));
  };

  return (
    <div className="user-form-container">
      <button className="back-btn" onClick={() => navigate("/dashboard/users")}>
        Back to User List
      </button>
      <h2>Add User</h2>

      <form className="user-form" onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" required onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" required onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" required onChange={handleChange} />

        <select name="role" onChange={handleChange}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddUser;
