import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "config";

export default (req: Request, res: Response, next: NextFunction) => {
  const token = req.header("x_auth_token");

  if (!token)
    return res.status(403).json({ data: null, response: "Access Denied" });

  const verify = jwt.verify(token, config.get("jwt_key"));

  if (!verify)
    return res
      .status(403)
      .json({ data: null, response: "Token is not Verified" });

  const decode = jwt.decode(token, config.get("jwt_key"));

  (req as any).user_id = decode;

  next();
};
