import type { Request, Response } from "express";
import Validation from "../validation.js";
import User from "../../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "config";
import Book from "../../models/book.js";
import mongoose from "mongoose";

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
  async comment(req: Request, res: Response) {
    const { text, book_id } = req.body;

    const book = await Book.findById(book_id);
    if (!book)
      return res
        .status(404)
        .json({ data: null, response: "کتابی با این شناسه پیدا نشد" });

    const { user_id } = (req as any).user_id;

    const user = await User.findById(user_id);
    if (!user)
      return res
        .status(404)
        .json({ data: null, response: "کاربری با این شناسه پیدا نشد" });

    user.comments.push({ text, book_id: book_id, book_name: book.name });
    const result = await user.save();
    res.status(201).json({
      data: { comment: { text, book_name: book.name } },
      response: "دیدگاه با موفقیت ثبت شد",
    });
  }
  async request(req: Request, res: Response) {
    const book_id = req.params.id;

    if (
      typeof book_id !== "string" ||
      !mongoose.Types.ObjectId.isValid(book_id)
    ) {
      return res
        .status(400)
        .json({ data: null, response: "شناسه کتاب معتبر نیست" });
    }

    const bookObjectId = new mongoose.Types.ObjectId(book_id);

    const book = await Book.findById(book_id);
    if (!book)
      return res
        .status(404)
        .json({ data: null, response: "کتابی با این شناسه پیدا نشد" });

    const { user_id } = (req as any).user_id;

    const user = await User.findById(user_id);
    if (!user)
      return res
        .status(404)
        .json({ data: null, response: "کاربری با این شناسه پیدا نشد" });

    const preview = await User.findOne({
      "requests.book_id": bookObjectId,
    });

    if (preview)
      return res
        .status(400)
        .json({ data: null, response: "قبلا برای این کتاب درخواست داده اید" });

    user.requests.push({ book_id: book_id, book_name: book.name });
    const result = await user.save();
    res.status(201).json({
      data: { request: { book_name: book.name } },
      response: "درخواست کتاب با موفقیت ثبت شد",
    });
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
