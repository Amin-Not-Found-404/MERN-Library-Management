import { body } from "express-validator";

export default new (class {
  createBook() {
    return [
      body("name").notEmpty().withMessage("نام کتاب معتبر نیست"),
      body("author").notEmpty().withMessage("نام نویسنده معتبر نیست"),
      body("translator").notEmpty().withMessage("نام مترجم معتبر نیست"),
      body("publisher").notEmpty().withMessage("نام ناشر معتبر نیست"),
      body("subject").notEmpty().withMessage("موضوع کتاب معتبر نیست"),
      body("genre").notEmpty().withMessage("سبک کتاب معتبر نیست"),
      body("aboutBook").notEmpty().withMessage("توضیحات کتاب معتبر نیست"),
      body("aboutAuthor").notEmpty().withMessage("توضیحات نویسنده معتبر نیست"),
    ];
  }
})();
