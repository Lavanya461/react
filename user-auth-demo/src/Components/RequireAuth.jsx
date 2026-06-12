import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  // Debug (optional)
  console.log("Protected Route:", location.pathname);

  // If user is NOT logged in → redirect to login
  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ path: location.pathname }}
        replace
      />
    );
  }

  // If logged in → allow access
  return children;
}

export default RequireAuth;