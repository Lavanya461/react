import { useParams, Link } from "react-router-dom";
import users from "../data";

function Content() {
  const { id } = useParams();

  const user = users.find(
    (item) => item.id === Number(id)
  );

  if (!user) {
    return <h2>User Not Found</h2>;
  }

  return (
    <div>
      <h1>User Details</h1>

      <h2>{user.name}</h2>

      <p>Age: {user.age}</p>
      <p>Gender: {user.gender}</p>
      <p>Profession: {user.profession}</p>
      <p>Email: {user.email}</p>
      <p>Company: {user.company}</p>
      <p>About: {user.about}</p>

      <Link to="/">Back To Home</Link>
    </div>
  );
}

export default Content;