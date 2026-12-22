import type { Request, Response } from "express";
import Validation from "../validation.js";
import User from "../../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "config";

export default new (class extends Validation {
  async register(req: Request, res: Response) {
    const { username, password, email } = req.body;

    const user = await User.findOne({ username, email });
    if (user)
      return res.status(400).json({
        data: null,
        response: "کاربری با این نام کاربری یا این ایمیل قبلا ثبت شده",
      });

    const genSalt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, genSalt);

    const newUser = new User({ username, password: hash, email });
    const result = await newUser.save();

    res
      .status(201)
      .json({ data: result, response: "کاربر جدید با موفقیت ثبت شد" });
  }
  async login(req: Request, res: Response) {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user)
      return res
        .status(404)
        .json({ data: null, response: "نام کاربری یا رمز عبور اشتباه است" });

    const compare = await bcrypt.compare(password, user.password);
    if (!compare)
      return res
        .status(400)
        .json({ data: null, response: "نام کاربری یا رمز عبور اشتباه است" });

    const token = jwt.sign({ user_id: user._id }, config.get("jwt_key"));

    res.json({ data: null, token, response: "خوش آمدید" });
  }
  async me(req: Request, res: Response) {
    const { user_id } = (req as any).user_id;

    const user = await User.findById(user_id);
    if (!user)
      return res.status(400).json({ data: null, response: "کاربری پیدا نشد" });

    res.json({ data: user, response: "Ok" });
  }
  async update(req: Request, res: Response) {
    const { user_id } = (req as any).user_id;
    const { username, password, email } = req.body;

    const user = await User.findById(user_id);

    if (!user)
      return res.status(404).json({
        data: null,
        response: "کاربری با این نام کاربری یا ایمیل پیدا نشد",
      });

    const genSalt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, genSalt);

    user.username = username;
    user.password = hash;
    user.email = email;

    const result = await user.save();
    res.json({ data: result, response: "کاربر با موفقیت به روز شد" });
  }
})();
