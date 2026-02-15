const { validationResult } = require("express-validator");

function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  return res.status(400).json({
    message: "Validation failed",
    errors: result.array().map((issue) => ({ field: issue.path, message: issue.msg }))
  });
}

module.exports = validateRequest;