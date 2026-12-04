import "../styles/loginPage.css";
import "../styles/signUpPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";
import { Link } from "react-router";

const SignUpPage = () => {
  return (
    <>
      <div className="sign-up">
        <div className="login-page d-flex justify-content-center align-items-center">
          <div className="wrapper shadow">
            <form>
              <p className="title">ثبت نام</p>
              <Input type="text" id="username" label="نام کاربری" />
              <Input type="password" id="password" label="رمز عبور" />
              <Input type="email" id="email" label="ایمیل" />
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
