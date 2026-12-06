import express from "express";
import Validation from "./validation.js";
import Controller from "./controller.js";

const router = express.Router();

router.get("/",Controller.getBooks);
router.get("/:id",Controller.getBook);
router.post("/add",Validation.createBook(),Controller.validate.bind(Controller),Controller.createBook);
router.delete("/:id",Controller.removeBook);

export default router;
