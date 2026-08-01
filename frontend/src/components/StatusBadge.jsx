export default function StatusBadge({ status }) {
  const colorMap = {
    Open: "bg-danger",
    "In Progress": "bg-warning text-dark",
    Closed: "bg-success",
  };
  return (
    <span className={`badge ${colorMap[status] || "bg-secondary"}`}>
      {status}
    </span>
  );
}
