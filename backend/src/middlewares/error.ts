import type { Request, Response, NextFunction } from "express";
import debug from "debug";
import winston from "winston";

const Err = debug("Err");
export default (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  winston.error(err.message, err);
  Err(err.message);
  res
    .status(500)
    .json({ data: null, response: err.message || "Internal Server Error" });
};
