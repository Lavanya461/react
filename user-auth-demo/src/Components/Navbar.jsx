import { Link } from "react-router-dom";
import {
  Home,
  LogIn,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
  }

  return (
    <div className="navbar">
      {/* LEFT SIDE */}
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          User Auth Demo
        </Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <Link to="/">
          <Home size={18} />
          Home
        </Link>

        {user ? (
          <>
            <Link to="/dashboard">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <span className="username">
              {user}
            </span>

            <button onClick={handleLogout}>
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <LogIn size={18} />
            Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;