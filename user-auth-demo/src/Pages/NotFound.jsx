import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page">
      <h1>404 - Page Not Found</h1>

      <p>
        The page you requested does not exist.
      </p>

      <p>
        Enter an invalid route intentionally to see the Not Found page.
      </p>

      <p>
        Try any URL other than the routes defined in this project.
      </p>

      <Link to="/">
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;