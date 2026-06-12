import UserList from "./components/UserList";
import "./styles/App.css";

function App() {
  return (
    <div className="app">
      <header>
        <h1>
          User Dashboard Snapshot
        </h1>

        <p>
          Search and explore user
          information
        </p>
      </header>

      <UserList />
    </div>
  );
}

export default App;