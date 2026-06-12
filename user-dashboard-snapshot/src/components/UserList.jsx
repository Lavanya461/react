import { useEffect, useMemo, useState } from "react";
import UserCard from "./UserCard";
import { fetchUsers } from "../api/userApi";

import "../styles/UserList.css";

function UserList() {
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await fetchUsers();

        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [users, search]);

  if (loading) {
    return (
      <h2 className="status">
        Loading users...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="error">
        {error}
      </h2>
    );
  }

  return (
    <>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className="user-grid">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
          />
        ))}
      </div>
    </>
  );
}

export default UserList;