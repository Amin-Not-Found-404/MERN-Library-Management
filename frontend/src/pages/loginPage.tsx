import "../styles/loginPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";
import { Link, useNavigate } from "react-router";
import { useState, type FormEvent } from "react";
import type { Login } from "../models/login";
import authService from "../services/auth";

const LoginPage = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const auth: Login = {
      username,
      password,
    };

    try {
      const response = await authService.login(auth);
      const data = response.data;
      const token = data.token;
      window.localStorage.setItem("token", token);
      // navigate("/home");
      window.location.assign("/home");
      console.log(data.response);
      setUsername("");
      setPassword("");
    } catch (e: any) {
      console.log(e.response.data.response);
    }
  };

  return (
    <>
      <div className="login-page d-flex justify-content-center align-items-center">
        <div className="wrapper shadow">
          <form noValidate onSubmit={handleSubmit}>
            <p className="title">ورود</p>
            <Input
              type="text"
              id="username"
              label="نام کاربری"
              value={username}
              setValue={setUsername}
            />
            <Input
              type="password"
              id="password"
              label="رمز عبور"
              value={password}
              setValue={setPassword}
            />
            <SubmitBtn label="ورود" />
            <div className="login-page-link">
              <Link to="/signup" className="link">
                ثبت نام نکرده ام
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
