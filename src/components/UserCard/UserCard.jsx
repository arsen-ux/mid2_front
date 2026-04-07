import "./UserCard.css";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <img className="user-card__image" src={user.image} alt={user.firstName} />
      <div className="user-card__info">
        <h3 className="user-card__name">{user.firstName} {user.lastName}</h3>
        <p className="user-card__age">Возраст: {user.age}</p>
        <p className="user-card__email">{user.email}</p>
      </div>
    </div>
  )
}
export default UserCard;



