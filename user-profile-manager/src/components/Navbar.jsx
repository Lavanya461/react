import "./Navbar.css";
import { useUserContext } from "../context/UserContext";

function Navbar() {
  const { loggedInUser } = useUserContext();

  return (
    <nav className="navbar">
      <h2>User Profile Manager</h2>

      <span>
        Welcome, {loggedInUser}
      </span>
    </nav>
  );
}

export default Navbar;