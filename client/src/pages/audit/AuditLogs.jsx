import { useEffect, useState } from "react";
import { auditApi } from "../../api/auditApi.js";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import Table, { CardField } from "../../components/common/Table.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { formatDate } from "../../utils/formatDate.js";

export default function AuditLogs() {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    auditApi.list().then((res) => setRows(res.items));
  }, []);
  return (
    <>
      <PageHeader
        title="Audit Logs"
        description="Important system actions, logins and record changes."
      />
      {!rows ? (
        <LoadingSpinner />
      ) : (
        <Table
          rows={rows}
          getKey={(row) => row._id}
          renderMobileCard={(row) => (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 font-bold text-slate-900">{row.action}</h2>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                  {row.entityType}
                </span>
              </div>
              <dl className="space-y-2">
                <CardField label="User">{row.user?.fullName || "-"}</CardField>
                <CardField label="Description">{row.description}</CardField>
                <CardField label="Date">
                  {formatDate(row.createdAt, { hour: "2-digit", minute: "2-digit" })}
                </CardField>
              </dl>
            </div>
          )}
          columns={[
            { key: "user", label: "User", render: (row) => row.user?.fullName || "-" },
            { key: "action", label: "Action" },
            { key: "entityType", label: "Entity" },
            { key: "description", label: "Description" },
            {
              key: "createdAt",
              label: "Date",
              render: (row) => formatDate(row.createdAt, { hour: "2-digit", minute: "2-digit" }),
            },
          ]}
        />
      )}
    </>
  );
}
