import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  name: { type: String, required: true },
  author: { type: String, required: true },
  translator: { type: String, required: true },
  publisher: { type: String, required: true },
  subject: { type: String, required: true },
  genre: { type: String, required: true },
  aboutBook: { type: String, required: true },
  aboutAuthor: { type: String, required: true },
  favorate: { type: Boolean, default: false },
  cover: {
    data: Buffer,
    contentType: String,
  },
});

const Book = mongoose.model("book", bookSchema);

export default Book;
