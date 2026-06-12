import { useEffect, useState } from "react";
import usersData from "../data/users";

function useUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setUsers(usersData);
    }, 500);
  }, []);

  return users;
}

export default useUsers;