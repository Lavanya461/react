import { Link } from "react-router-dom";
import "./UserCard.css";

function UserCard({ user }) {
  return (
    <div className="card">
      <img src={user.image} alt={user.name} />

      <h3>{user.name}</h3>

      <p>{user.role}</p>

      <Link to={`/profile/${user.id}`}>
        View Profile
      </Link>
    </div>
  );
}

export default UserCard;