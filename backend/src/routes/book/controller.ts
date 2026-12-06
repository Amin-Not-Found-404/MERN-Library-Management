import type { Request, Response } from "express";
import Validation from "../validation.js";
import Book from "../../models/book.js";

export default new (class extends Validation {
  async getBooks(req: Request, res: Response) {
    const books = await Book.find({});
    res.json({ data: books, response: "Ok" });
  }
  async getBook(req: Request, res: Response) {
    const book = await Book.findById(req.params.id);
    if (!book)
      return res.status(404).json({ data: null, response: "کتابی پیدا نشد" });
    res.json({ data: book, response: "Ok" });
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
    });
    const result = await newBook.save();
    res
      .status(201)
      .json({ data: result, response: "کتاب جدید با موفقیت اضافه شد" });
  }
  async removeBook(req: Request, res: Response) {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book)
      return res.status(404).json({ data: null, response: "کتابی پیدا نشد" });
    res.json({ data: book, response: "کتاب با موفقیت حذف شد" });
  }
})();
