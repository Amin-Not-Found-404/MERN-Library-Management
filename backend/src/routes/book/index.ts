import express from "express";
import Validation from "./validation.js";
import Controller from "./controller.js";
import upload from "../../middlewares/upload.js";

const router = express.Router();

router.get("/",Controller.getBooks);
router.get("/:id",Controller.getBook);
router.get("/:id/cover",Controller.getBookCover);
router.post("/add",upload.single("cover"),Validation.createBook(),Controller.validate.bind(Controller),Controller.createBook);
router.delete("/:id",Controller.removeBook);

export default router;
