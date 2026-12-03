import "../styles/loginPage.css";
import "../styles/signUpPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";

const SignUpPage = () => {
  return (
    <>
      <div className="sign-up">
        <div className="login-page d-flex justify-content-center align-items-center">
          <div className="wrapper">
            <form>
              <p className="title">ثبت نام</p>
              <Input type="text" id="username" label="نام کاربری" />
              <Input type="password" id="password" label="رمز عبور" />
              <Input type="email" id="email" label="ایمیل" />
              <SubmitBtn label="ثبت" />
              <div className="login-page-link">
                <a href="" className="link">
                  ثبت نام کرده ام
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUpPage;
