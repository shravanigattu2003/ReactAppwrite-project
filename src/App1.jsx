import { Outlet, useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";

import TodoAppPage from "./pages/TodoAppPage";
import HomePage from "./pages/HomePage";
import LogInPage from "./pages/LogInPage";
import RegisterUserPage from "./pages/RegisterUserPage";

import Navbar from "./components/Navbar";
import AppHeader from "./components/AppHeader";

import AppwriteAccount from "./appwrite-service/AppwriteAccount";
import useUserStore from "./stores/useUserStore";

function App1() {
  console.log("/ page App component rendered!");

  const navigate = useNavigate();
  const appwriteAccount = new AppwriteAccount();
  const setUser = useUserStore((state) => state.setUser);

  const getCurrentUser = async () => {
    try {
      const currentUser = await appwriteAccount.getCurrentUser();
      console.log(currentUser);
      setUser(currentUser);
    } catch (error) {
      console.error(error);
      navigate("/login");
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  return (
    <div>
      <nav>
        <Link to="/profile">My Profile</Link>
      </nav>

      <h1>Home Page</h1>

      <AppHeader />

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App1;