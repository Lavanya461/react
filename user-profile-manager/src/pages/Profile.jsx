import { useParams } from "react-router-dom";
import users from "../data/users";
import "./Profile.css";

function Profile() {
  const { id } = useParams();

  const user = users.find(
    (u) => u.id === Number(id)
  );

  if (!user) {
    return <h2>User Not Found</h2>;
  }

  return (
    <div className="profile">
      <img
        src={user.image}
        alt={user.name}
      />

      <h1>{user.name}</h1>

      <h3>{user.role}</h3>

      <p>{user.email}</p>
    </div>
  );
}

export default Profile;