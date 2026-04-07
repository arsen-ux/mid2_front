import { createContext, useState, useContext, useEffect } from "react";
import useFetch from "../hooks/useFetch";

const UserContext = createContext()

function UserProvider({ children }) {
  const { data, loading, error } = useFetch("https://dummyjson.com/users")
  const [users, setUsers] = useState([])
  useEffect(() => {
    if (data && data.users) {
      setUsers(data.users)
    }
  }, [data])

  function addUser(user) {
    setUsers([user, ...users])
  }

  return (
    <UserContext.Provider value={{ users, loading, error, addUser }}>
      {children}
    </UserContext.Provider>
  )
}

function useUsers() {
  return useContext(UserContext)
}

export { UserProvider, useUsers };
