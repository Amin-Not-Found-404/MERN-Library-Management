import express from "express";
import Validation from "./validation.js";
import Controller from "./controller.js";

const router = express.Router();

router.post("/register",Validation.register(),Controller.validate.bind(Controller),Controller.register);
router.post("/login",Validation.login(),Controller.validate.bind(Controller),Controller.login);

export default router;
