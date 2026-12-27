import "../styles/loginPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";
import { Link, useNavigate } from "react-router";
import { useState, type FormEvent, useContext } from "react";
import type { Login } from "../models/login";
import authService from "../services/auth";
import { toast } from "react-toastify";
import Alert from "../components/alert";
import AuthContext from "../contexts/authContext";

const LoginPage = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errors, setErrors] = useState<string[] | string>([]);
  const [loadSubmit, setLoadSubmit] = useState<boolean>(true);

  const navigate = useNavigate();

  const context = useContext(AuthContext);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const auth: Login = {
      username,
      password,
    };

    try {
      setLoadSubmit(false);
      const response = await authService.login(auth);
      const data = response.data;
      const token = data.token;
      window.localStorage.setItem("token", token);
      context && context.setToken(token);
      navigate("/home");
      toast.success(data.response);
      setUsername("");
      setPassword("");
    } catch (e: any) {
      setErrors(e.response.data.response);
      setLoadSubmit(true);
    }
  };

  return (
    <>
      {errors.length !== 0 && <Alert errors={errors} />}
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
            <SubmitBtn label="ورود" loadSubmit={loadSubmit} />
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
