import mongoose from "mongoose";
import { isStringObject } from "util/types";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  email: { type: String, required: true },
  comments: {
    type: [
      {
        text: { type: String },
        book_id: { type: mongoose.Schema.ObjectId },
        book_name: { type: String },
      },
    ],
    default: [],
  },
  requests: {
    type: [
      {
        book_id: { type: mongoose.Schema.ObjectId },
        book_name: { type: String },
      },
    ],
    default: [],
  },
});

const User = mongoose.model("user", userSchema);

export default User;
