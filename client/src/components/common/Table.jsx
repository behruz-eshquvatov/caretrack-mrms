import MobileCardList from "./MobileCardList.jsx";

export function CardField({ label, children }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 text-sm">
      <dt className="font-semibold text-slate-500">{label}</dt>
      <dd className="min-w-0 break-words text-right text-slate-800">{children || "-"}</dd>
    </div>
  );
}

export default function Table({ columns, rows, getKey, renderMobileCard }) {
  return (
    <>
      {renderMobileCard ? (
        <MobileCardList rows={rows} getKey={getKey} renderCard={renderMobileCard} />
      ) : null}
      <div
        className={`overflow-hidden rounded-lg border border-slate-200 bg-white/90 shadow-sm shadow-slate-200/60 ${
          renderMobileCard ? "hidden md:block" : ""
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-teal-50 text-xs uppercase tracking-[0.18em] text-slate-500">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} className="px-4 py-3 font-bold">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={getKey(row)} className="text-slate-700">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 align-top">
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
