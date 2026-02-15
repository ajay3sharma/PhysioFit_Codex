function VideoLinkInput({ value, onChange, id }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-text-muted">
        Video URL (optional)
      </label>
      <input
        id={id}
        type="url"
        placeholder="https://example.com/video"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-border px-3 py-2 text-sm"
      />
    </div>
  );
}

export default VideoLinkInput;