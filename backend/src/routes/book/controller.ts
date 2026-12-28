import type { Request, Response } from "express";
import Validation from "../validation.js";
import Book from "../../models/book.js";

export default new (class extends Validation {
  async getBooks(req: Request, res: Response) {
    const books = await Book.find({}).select("-cover.data");
    res.json({ data: books, response: "Ok" });
  }
  async getBook(req: Request, res: Response) {
    const book = await Book.findById(req.params.id).select("-cover.data");
    if (!book)
      return res.status(404).json({ data: null, response: "کتابی پیدا نشد" });
    res.json({ data: book, response: "Ok" });
  }
  async search(req: Request, res: Response) {
    const q = req.query.q as string;
    if (!q)
      return res
        .status(400)
        .json({ data: null, response: "جست و جو ناموفق بود" });

    const books = await Book.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { author: { $regex: q, $options: "i" } },
        { translator: { $regex: q, $options: "i" } },
      ],
    }).select("-cover.data");
    if (!books || books.length === 0)
      return res.status(404).json({ data: null, response: "کتابی پیدا نشد" });

    res.json({ data: books, response: "Ok" });
  }
  async getBookCover(req: Request, res: Response) {
    const book = await Book.findById(req.params.id);
    if (!book || !book.cover?.contentType || !book.cover?.data)
      return res.status(404).json({ data: null, response: "کتابی پیدا نشد" });

    res.set("Content-Type", book.cover?.contentType);
    res.send(book.cover.data);
  }
  async createBook(req: Request, res: Response) {
    const {
      name,
      author,
      translator,
      publisher,
      subject,
      genre,
      aboutBook,
      aboutAuthor,
    } = req.body;

    const book = await Book.findOne({ name, author });
    if (book)
      return res
        .status(400)
        .json({ data: null, response: "این کتاب قبلا ثبت شده است" });

    const newBook = new Book({
      name,
      author,
      translator,
      publisher,
      subject,
      genre,
      aboutBook,
      aboutAuthor,
      cover: { data: req.file?.buffer, contentType: req.file?.mimetype },
    });
    const result = await newBook.save();
    res
      .status(201)
      .json({ data: result, response: "کتاب جدید با موفقیت اضافه شد" });
  }
  async removeBook(req: Request, res: Response) {
    const books = await Book.find({});

    if (books && books.length <= 1)
      return res
        .status(400)
        .json({ data: null, response: "نمی تونی همه کتاب ها رو پاک کنی" });

    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book)
      return res.status(404).json({ data: null, response: "کتابی پیدا نشد" });

    res.json({ data: book, response: "کتاب با موفقیت حذف شد" });
  }
  async favorateBook(req: Request, res: Response) {
    const book = await Book.findById(req.params.id);
    if (!book)
      return res.status(404).json({ data: null, response: "کتابی پیدا نشد" });

    if (book.favorate === false) {
      book.favorate = true;
      await book.save();
      res.json({ data: null, response: "کتاب نشان دار شد" });
    } else {
      book.favorate = false;
      await book.save();
      res.json({ data: null, response: "نشان کتاب حذف شد" });
    }
  }
  async getFavorates(req: Request, res: Response) {
    const favorates = await Book.find({ favorate: true }).select("-cover.data");
    res.json({ data: favorates, response: "Ok" });
  }
})();
