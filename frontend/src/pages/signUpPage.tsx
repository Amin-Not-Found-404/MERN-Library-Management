import "../styles/loginPage.css";
import "../styles/signUpPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";
import { Link } from "react-router";
import { useState, type FormEvent } from "react";
import authService from "../services/auth";
import type { Signup } from "../models/signup";

const SignUpPage = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const auth: Signup = {
      username,
      password,
      email,
    };

    try {
      const response = await authService.register(auth);
      const data = response.data;
      console.log(data.response);
      setUsername("");
      setPassword("");
      setEmail("");
    } catch (e: any) {
      console.log(e.response.data.response);
    }
  };

  return (
    <>
      <div className="sign-up">
        <div className="login-page d-flex justify-content-center align-items-center">
          <div className="wrapper shadow">
            <form noValidate onSubmit={handleSubmit}>
              <p className="title">ثبت نام</p>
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
              <Input
                type="email"
                id="email"
                label="ایمیل"
                value={email}
                setValue={setEmail}
              />
              <SubmitBtn label="ثبت" />
              <div className="login-page-link">
                <Link to="/login" className="link">
                  ثبت نام کرده ام
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUpPage;
