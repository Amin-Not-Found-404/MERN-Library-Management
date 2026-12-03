import "../styles/loginPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";

const LoginPage = () => {
  return (
    <>
      <div className="login-page d-flex justify-content-center align-items-center">
        <div className="wrapper">
          <form>
            <p className="title">ورود</p>
            <Input type="text" id="username" label="نام کاربری" />
            <Input type="password" id="password" label="رمز عبور" />
            <SubmitBtn label="ورود" />
            <div className="login-page-link">
              <a href="" className="link">
                ثبت نام نکرده ام
              </a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
