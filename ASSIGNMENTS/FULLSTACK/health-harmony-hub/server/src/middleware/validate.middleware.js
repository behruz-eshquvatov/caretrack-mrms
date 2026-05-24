export function assertRequired(body, fields) {
  const missing = fields.filter((field) => body[field] === undefined || body[field] === "");
  if (missing.length) {
    const error = new Error(`Missing required fields: ${missing.join(", ")}`);
    error.statusCode = 400;
    throw error;
  }
}

export function validateBody(rules) {
  return (req, _res, next) => {
    try {
      for (const rule of rules) rule(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
}

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ""));
