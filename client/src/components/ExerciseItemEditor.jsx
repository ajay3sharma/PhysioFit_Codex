import VideoLinkInput from "./VideoLinkInput";

function ExerciseItemEditor({ exercise, onChange, onRemove, index }) {
  const update = (field, value) => {
    onChange({ ...exercise, [field]: value });
  };

  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-semibold">Exercise {index + 1}</h4>
        <button type="button" onClick={onRemove} className="text-sm text-error">
          Remove
        </button>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        <input
          type="text"
          placeholder="Name"
          value={exercise.name}
          onChange={(e) => update("name", e.target.value)}
          className="rounded-md border border-border px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Frequency (e.g. daily)"
          value={exercise.frequency}
          onChange={(e) => update("frequency", e.target.value)}
          className="rounded-md border border-border px-3 py-2 text-sm"
        />
        <input
          type="number"
          min="1"
          placeholder="Sets"
          value={exercise.sets}
          onChange={(e) => update("sets", Number(e.target.value || 0))}
          className="rounded-md border border-border px-3 py-2 text-sm"
        />
        <input
          type="number"
          min="1"
          placeholder="Reps"
          value={exercise.reps}
          onChange={(e) => update("reps", Number(e.target.value || 0))}
          className="rounded-md border border-border px-3 py-2 text-sm"
        />
      </div>
      <textarea
        rows="3"
        placeholder="Instructions"
        value={exercise.instructions}
        onChange={(e) => update("instructions", e.target.value)}
        className="mt-2 w-full rounded-md border border-border px-3 py-2 text-sm"
      />
      <div className="mt-2">
        <VideoLinkInput
          id={`video-url-${index}`}
          value={exercise.videoUrl || ""}
          onChange={(value) => update("videoUrl", value)}
        />
      </div>
    </div>
  );
}

export default ExerciseItemEditor;