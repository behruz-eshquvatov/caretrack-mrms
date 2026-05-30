export default function LoadingSpinner({ fullScreen = false }) {
  return (
    <div className={`grid place-items-center ${fullScreen ? "min-h-screen" : "min-h-48"}`}>
      <div className="size-10 animate-spin rounded-full border-2 border-cyan-100 border-t-transparent" />
    </div>
  );
}
