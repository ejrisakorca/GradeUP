export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value + "T12:00:00");
  return date.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
}