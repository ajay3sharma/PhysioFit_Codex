import StatusBadge from "./StatusBadge";

function PlanCard({ plan, canManage, onDelete, onProgress }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="font-heading text-lg font-semibold text-text">{plan.title}</h3>
        <StatusBadge status={plan.status} />
      </div>
      <p className="mb-2 text-sm text-text-muted">Diagnosis: {plan.diagnosis}</p>

      <ul className="mb-3 list-disc space-y-1 pl-5 text-sm text-text-muted">
        {plan.exercises?.map((exercise) => (
          <li key={`${plan._id}-${exercise.name}`}>
            <span className="font-medium text-text">{exercise.name}</span> - {exercise.sets}x{exercise.reps} ({exercise.frequency})
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {canManage ? (
          <button
            type="button"
            onClick={() => onDelete(plan._id)}
            className="rounded-md border border-error px-3 py-1.5 text-sm text-error hover:bg-error/10"
          >
            Delete
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onProgress(plan._id)}
            className="rounded-md border border-success px-3 py-1.5 text-sm text-success hover:bg-success/10"
          >
            Mark Progress
          </button>
        )}
      </div>
    </article>
  );
}

export default PlanCard;