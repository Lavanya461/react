import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Optional debug
  console.log("Dashboard location:", location);

  function handleLogout() {
    logout();
  }

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <p>Welcome {user}</p>

      <button onClick={handleLogout}>
        Sign Out
      </button>
    </div>
  );
}

export default Dashboard;