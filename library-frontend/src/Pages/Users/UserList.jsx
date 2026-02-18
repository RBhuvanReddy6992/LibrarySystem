import { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../services/userService";
import { useNavigate } from "react-router-dom";
import "./User.css";
import "../Styles/Table.css";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const loadUsers = () => {
    getAllUsers().then(res => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this user?")) {
      deleteUser(id).then(() => loadUsers());
    }
  };

  return (
    <div className="user-container">
      <h2>Users</h2>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => navigate(`/dashboard/users/edit/${user.id}`)}
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
