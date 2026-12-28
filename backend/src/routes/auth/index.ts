import express from "express";
import Validation from "./validation.js";
import Controller from "./controller.js";
import protect from "../../middlewares/protect.js";

const router = express.Router();

router.post(
  "/register",
  Validation.register(),
  Controller.validate.bind(Controller),
  Controller.register,
);
router.post(
  "/login",
  Validation.login(),
  Controller.validate.bind(Controller),
  Controller.login,
);
router.post("/comment", protect, Controller.comment);
router.post("/request/:id", protect, Controller.request);
router.get("/me", protect, Controller.me);
router.put(
  "/update",
  protect,
  Validation.register(),
  Controller.validate.bind(Controller),
  Controller.update,
);

export default router;
