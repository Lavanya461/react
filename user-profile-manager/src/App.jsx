import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <UserProvider>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/profile/:id"
          element={<Profile />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </UserProvider>
  );
}

export default App;