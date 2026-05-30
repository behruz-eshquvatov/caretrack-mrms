export default function Button({ variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-teal-600 text-white hover:bg-teal-700",
    subtle: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    danger: "bg-rose-500 text-white hover:bg-rose-400",
  };

  return (
    <button
      {...props}
      className={`inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto ${styles[variant]} ${className}`}
    />
  );
}
