import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [name, setName] = useState("");

  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.path || "/dashboard";

  function handleLogin() {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    login(name);
    navigate(redirectPath, { replace: true });
  }

  // ✅ FIXED: define function BEFORE return
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleLogin();
    }
  }

  useEffect(() => {
    console.log("Auth State:", user);
  }, [user]);

  return (
    <div className="page">
      <h1>Welcome</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={handleKeyDown}   // ✅ now works
      />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;