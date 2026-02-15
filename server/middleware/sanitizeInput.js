function sanitizeString(value) {
  if (typeof value !== "string") {
    return value;
  }
  return value.replace(/[<>]/g, "").trim();
}

function sanitizeObject(input) {
  if (Array.isArray(input)) {
    return input.map(sanitizeObject);
  }

  if (input && typeof input === "object") {
    const output = {};
    for (const key of Object.keys(input)) {
      if (key.startsWith("$") || key.includes(".")) {
        continue;
      }
      output[key] = sanitizeObject(input[key]);
    }
    return output;
  }

  return sanitizeString(input);
}

function sanitizeInput(req, _res, next) {
  if (req.body && typeof req.body === "object") {
    req.body = sanitizeObject(req.body);
  }
  if (req.query && typeof req.query === "object") {
    req.query = sanitizeObject(req.query);
  }
  next();
}

module.exports = sanitizeInput;