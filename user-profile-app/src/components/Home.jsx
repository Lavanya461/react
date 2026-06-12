import { Link } from "react-router-dom";
import users from "../data";

function Home() {
  return (
    <div>
      <h1>User Profiles</h1>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            margin: "10px"
          }}
        >
          <h2>{user.name}</h2>

          <p>Profession: {user.profession}</p>

          <Link to={`/user/${user.id}`}>
            View Profile
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;