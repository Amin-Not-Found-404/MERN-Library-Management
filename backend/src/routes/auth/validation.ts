import { body } from "express-validator";

export default new (class {
  register() {
    return [
      body("username").notEmpty().withMessage("نام کاربری معبتر نیست"),
      body("password").notEmpty().withMessage("رمز عبور معبتر نیست"),
      body("email").notEmpty().withMessage("ایمیل معبتر نیست"),
    ];
  }
  login() {
    return [
      body("username").notEmpty().withMessage("نام کاربری معبتر نیست"),
      body("password").notEmpty().withMessage("رمز عبور معبتر نیست"),
    ];
  }
})();
