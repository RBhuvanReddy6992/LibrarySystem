import { Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import Home from "./Pages/Home";
import Signin from "./Pages/Signin";
import Signup from "./Pages/Signup";
import Books from "./Pages/Books";
import BookList from "./Pages/Books/BookList";
import AddBook from "./Pages/Books/AddBook";
import EditBook from "./Pages/Books/EditBook";
import Users from "./Pages/Users";
import UserList from "./Pages/Users/UserList";
import EditUser from "./Pages/Users/UserEdit";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="books" element={<Books />}>
          <Route index element={<BookList />} />
          <Route path="add" element={<AddBook />} />
          <Route path="edit/:id" element={<EditBook />} />
          
        </Route>
        <Route path="users" element={<Users />}>
          <Route index element={<UserList />} />
          <Route path="edit/:id" element={<EditUser />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
