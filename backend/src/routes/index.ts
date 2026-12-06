import express from "express";
import bookRouter from "./book/index.js";
import authRouter from "./auth/index.js";

const router = express.Router();

router.use("/book", bookRouter);
router.use("/auth", authRouter);

export default router;
