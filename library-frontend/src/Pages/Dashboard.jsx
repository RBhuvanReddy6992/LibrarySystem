
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import "./Styles/Dashboard.css";


const Dashboard = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <h1>Welcome to Library Management Dashboard</h1>
        <Outlet />
      </div>
      
    </div>
  );
};

export default Dashboard;
