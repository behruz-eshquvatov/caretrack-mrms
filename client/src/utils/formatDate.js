export function formatDate(value, options = {}) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    ...options,
  }).format(new Date(value));
}
