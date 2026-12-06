import express from "express";
import morgan from "morgan";
import debug from "debug";
import config from "config";
import mongoose from "mongoose";
import cors from "cors";
import winston from "winston";
import Err from "./middlewares/error.js";
import router from "./routes/index.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use(morgan("short"));

app.use("/api", router);

//! Database
const DB = debug("DB");
mongoose
  .connect(config.get("DB.address"))
  .then(() => DB("Connected to DB Successfuly"))
  .catch(() => DB("Connection Failed"));
//! Database

//! Errors
winston.add(new winston.transports.File({ filename: "logs.log" }));
const EX = debug("EX");
process.on("uncaughtException", (ex) => {
  EX(ex.message);
  winston.error(ex.message, ex);
  process.exit(1);
});
process.on("unhandledRejection", (ex: Error) => {
  EX(ex.message);
  winston.error(ex.message, ex);
  process.exit(1);
});
app.use(Err);
//! Errors

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening to Port ${port}`));
