import "../styles/loginPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";
import { Link } from "react-router";

const LoginPage = () => {
  return (
    <>
      <div className="login-page d-flex justify-content-center align-items-center">
        <div className="wrapper shadow">
          <form>
            <p className="title">ورود</p>
            <Input type="text" id="username" label="نام کاربری" />
            <Input type="password" id="password" label="رمز عبور" />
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
