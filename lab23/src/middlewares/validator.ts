import { Request, Response, NextFunction } from "express";
import { ZodObject } from "zod";

const validateSchema = (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });
    next();
  } catch (error: any) {
    return res.status(400).json({ message: error.errors || error.message });
  }
};

export default validateSchema;
//697a0cdc6a24cd4c69f7f0f5