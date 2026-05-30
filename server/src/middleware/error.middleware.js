export function notFound(_req, res) {
  res.status(404).json({ success: false, message: "API route not found" });
}

export function errorHandler(err, _req, res, _next) {
  console.error(err);
  const status = err.statusCode || err.status || 500;
  const message =
    err.name === "ValidationError"
      ? Object.values(err.errors)
          .map((e) => e.message)
          .join(", ")
      : err.code === 11000
        ? "Duplicate value already exists"
        : err.message || "Server error";

  res.status(status).json({ success: false, message });
}
