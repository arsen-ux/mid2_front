import { useState } from "react";
import { useUsers } from "../context/UserContext";
import useDebounce from "../hooks/useDebounce";
import UserCard from "../components/UserCard/UserCard";
import UserForm from "../components/UserForm/UserForm";
import "./UsersPage.css";

function UsersPage() {
  const { users, loading, error } = useUsers()
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounce(search, 500)

  const filteredUsers = users.filter(user =>
    user.firstName.toLowerCase().includes(debouncedSearch.toLowerCase())
  )
  return (
    <div className="users-page">
      <h1 className="users-page__title">Список Пользователей</h1>
      <UserForm />

      <input
        className="users-page__search"
        type="text"
        placeholder="Search by first name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <p className="users-page__loading">Загрузочка(жди пж)...</p>}

      {error && <p className="users-page__error">Оппаа, что=то пошло нее так</p>}

      {!loading && !error && filteredUsers.length === 0 && (
        <p className="users-page__empty">Такого пользователя нету, норм пиши, у тя мисклики</p>
      )}
      {!loading && !error && filteredUsers.length > 0 && (
        <div className="users-page__list">
          {filteredUsers.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  )
}

export default UsersPage;