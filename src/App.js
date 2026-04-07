import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserProvider } from "./context/UserContext";
import UsersPage from "./pages/UsersPage";
import "./App.css";
function App() {
  return (
    <UserProvider>
      <UsersPage />
      <ToastContainer />
    </UserProvider>
  )
}
export default App;