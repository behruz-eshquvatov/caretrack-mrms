export default function MobileCardList({ rows, getKey, renderCard }) {
  return (
    <div className="grid gap-3 md:hidden">
      {rows.map((row) => (
        <article
          key={getKey(row)}
          className="rounded-lg border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/70"
        >
          {renderCard(row)}
        </article>
      ))}
    </div>
  );
}
