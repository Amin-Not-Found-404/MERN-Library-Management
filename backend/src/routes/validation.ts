import type { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

class Validation {
  validationBody(req: Request, res: Response) {
    const result = validationResult(req);
    const messages: string[] = [];
    if (!result.isEmpty()) {
      const errors = result.array();
      errors.forEach((error) => {
        messages.push(error.msg);
      });
      res.status(400).json({ data: null, response: messages });
      return false;
    }
    return true;
  }
  validate(req: Request, res: Response, next: NextFunction) {
    if (!this.validationBody(req, res)) return;
    next();
  }
}

export default Validation;
