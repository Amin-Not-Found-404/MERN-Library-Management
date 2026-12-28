import express from "express";
import Validation from "./validation.js";
import Controller from "./controller.js";
import upload from "../../middlewares/upload.js";
import protect from "../../middlewares/protect.js";

const router = express.Router();

router.get("/", Controller.getBooks);
router.get("/favorates", protect, Controller.getFavorates);
router.get("/search", Controller.search);
router.get("/:id", Controller.getBook);
router.get("/:id/cover", Controller.getBookCover);
router.post(
  "/add",
  protect,
  upload.single("cover"),
  Validation.createBook(),
  Controller.validate.bind(Controller),
  Controller.createBook,
);
router.get("/:id/favorate", Controller.favorateBook);
router.delete("/:id", Controller.removeBook);

export default router;
