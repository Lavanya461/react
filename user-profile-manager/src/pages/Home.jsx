import UserCard from "../components/UserCard";
import useUsers from "../hooks/useUsers";
import "./Home.css";

function Home() {
  const users = useUsers();

  return (
    <div className="home">
      <h1>User Profiles</h1>

      <div className="grid">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;