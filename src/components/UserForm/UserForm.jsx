import { useState } from "react";
import { useUsers } from "../../context/UserContext";
import "./UserForm.css";

function UserForm() {
  const { addUser } = useUsers()
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: ""
  })

  const [errors, setErrors] = useState({})
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const newErrors = {}
    if (!form.firstName) newErrors.firstName = "Он должен быть не пустым братишшка"
    if (!form.lastName) newErrors.lastName = "Он должен быть не пустым братишшка"
    if (!form.email.includes("@")) newErrors.email = "Email обязан содержать @, иначе ты не умеешь создавать аккаунт"
    if (!form.age || Number(form.age) <= 0) newErrors.age = "Ну, нету же человек который еще не родился и заполняет эту форму, обязательно > 0"
    return newErrors
  }
  function onSubmit(e) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    addUser({
      id: Date.now(),
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      age: form.age,
      image: "https://dummyjson.com/icon/emilys/128"
    })
    setForm({ firstName: "", lastName: "", email: "", age: "" })
    setErrors({})
  }
  return (
    <form className="user-form" onSubmit={onSubmit}>
      <h2 className="user-form__title">Добавление пользователя</h2>

      <div className="user-form__field">
        <input
          className="user-form__input"
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
        />
        {errors.firstName && <p className="user-form__error">{errors.firstName}</p>}
      </div>

      <div className="user-form__field">
        <input
          className="user-form__input"
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
        />
        {errors.lastName && <p className="user-form__error">{errors.lastName}</p>}
      </div>

      <div className="user-form__field">
        <input
          className="user-form__input"
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="user-form__error">{errors.email}</p>}
      </div>

      <div className="user-form__field">
        <input
          className="user-form__input"
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />
        {errors.age && <p className="user-form__error">{errors.age}</p>}
      </div>

      <button className="user-form__button" type="submit">Добавление пользователя</button>
    </form>
  )
}
export default UserForm;



