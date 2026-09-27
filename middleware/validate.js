import { validationResult } from "express-validator";

/**
 * Express middleware that checks express-validator results and returns
 * 400 with an array of error messages if any validations failed.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

export default validate;
