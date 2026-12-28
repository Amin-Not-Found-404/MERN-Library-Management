import "../styles/loginPage.css";
import "../styles/signUpPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";
import { Link, useNavigate } from "react-router";
import { useState, type FormEvent } from "react";
import authService from "../services/auth";
import type { Signup } from "../models/signup";
import Alert from "../components/alert";
import { toast } from "react-toastify";

const SignUpPage = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [errors, setErrors] = useState<string[] | string>([]);
  const [loadSubmit, setLoadSubmit] = useState<boolean>(true);

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const auth: Signup = {
      username,
      password,
      email,
    };

    try {
      setLoadSubmit(false);
      const response = await authService.register(auth);
      const data = response.data;
      toast.success(data.response);
      setUsername("");
      setPassword("");
      setEmail("");
      navigate("/login");
    } catch (e: any) {
      setErrors(e.response.data.response);
      setLoadSubmit(true);
    }
  };

  return (
    <>
      {errors.length !== 0 && <Alert errors={errors} />}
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
              <SubmitBtn label="ثبت" loadSubmit={loadSubmit} />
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
