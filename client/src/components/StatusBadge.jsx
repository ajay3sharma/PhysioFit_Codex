const classes = {
  ACTIVE: "bg-success/10 text-success",
  DRAFT: "bg-warning/10 text-warning",
  ARCHIVED: "bg-text-muted/20 text-text-muted",
  COMPLETED: "bg-success/10 text-success"
};

function StatusBadge({ status = "ACTIVE" }) {
  return (
    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${classes[status] || "bg-info/10 text-info"}`}>
      {status}
    </span>
  );
}

export default StatusBadge;