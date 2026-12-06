import "./styles/main.css";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import HomePage from "./pages/homePage";
import LoginPage from "./pages/loginPage";
import SignUpPage from "./pages/signUpPage";
import AddBookPage from "./pages/addBookPage";
import ProfilePage from "./pages/profilePage";
import BookPage from "./pages/bookPage";
import MainPage from "./pages/mainPage";
import { Routes, Route, Navigate, useNavigate } from "react-router";

const App = () => {
  const navigate = useNavigate();
  return (
    <>
      <Routes>
        <Route element={<MainPage />}>
          <Route path="/" element={<HomePage />} />
          {window.localStorage.getItem("token") ? (
            <>
              <Route path="/add" element={<AddBookPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </>
          ) : (
            <>{navigate("/login")}</>
          )}
          <Route path="/book/:id" element={<BookPage />} />
          <Route path="/home" element={<Navigate to="/" />} />
        </Route>
        <Route path="login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Routes>
    </>
  );
};

export default App;
