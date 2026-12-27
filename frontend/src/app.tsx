import "./styles/main.css";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import HomePage from "./pages/homePage";
import LoginPage from "./pages/loginPage";
import SignUpPage from "./pages/signUpPage";
import AddBookPage from "./pages/addBookPage";
import ProfilePage from "./pages/profilePage";
import BookPage from "./pages/bookPage";
import FavoratesPage from "./pages/favoratesPage";
import MainPage from "./pages/mainPage";
import Protect from "./components/protect";
import NotFound from "./pages/notFound";
import { Routes, Route, Navigate } from "react-router";
import { ToastContainer } from "react-toastify";
import AuthContext from "./contexts/authContext";
import { useState } from "react";

const App = () => {
  const [token, setToken] = useState<string | null>(
    window.localStorage.getItem("token"),
  );
  return (
    <>
      <ToastContainer rtl position="bottom-right" />
      <AuthContext.Provider value={{ token, setToken }}>
        <Routes>
          <Route element={<MainPage />}>
            <Route path="/" element={<HomePage />} />
            <Route element={<Protect />}>
              <Route path="/add" element={<AddBookPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/favorates" element={<FavoratesPage />} />
            </Route>
            <Route path="/book/:id" element={<BookPage />} />
            <Route path="/home" element={<Navigate to="/" />} />
          </Route>
          <Route path="login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthContext.Provider>
    </>
  );
};

export default App;
