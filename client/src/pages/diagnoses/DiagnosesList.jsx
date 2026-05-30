import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { diagnosisApi } from "../../api/diagnosisApi.js";
import Button from "../../components/common/Button.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import Modal from "../../components/common/Modal.jsx";
import SearchInput from "../../components/common/SearchInput.jsx";
import Table, { CardField } from "../../components/common/Table.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { useDebounce } from "../../hooks/useDebounce.js";
import { formatDate } from "../../utils/formatDate.js";
import DiagnosisForm from "./DiagnosisForm.jsx";

export default function DiagnosesList() {
  const [rows, setRows] = useState(null);
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const debounced = useDebounce(search);

  useEffect(() => {
    diagnosisApi.list({ search: debounced }).then((res) => setRows(res.items));
  }, [debounced]);

  const refresh = () => diagnosisApi.list({ search: debounced }).then((res) => setRows(res.items));
  const created = async () => {
    await refresh();
    setCreateOpen(false);
  };
  const statusFilters = ["all", "active", "resolved", "chronic"];
  const filteredRows =
    rows?.filter((row) => statusFilter === "all" || row.status?.toLowerCase() === statusFilter) ||
    [];

  return (
    <>
      <PageHeader
        title="Diagnoses"
        description="Clinical diagnosis records with ICD code and severity."
        action={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus size={18} />
            Add diagnosis
          </Button>
        }
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          className="w-full sm:w-96"
          placeholder="Search diagnoses"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((filter) => (
            <Button
              key={filter}
              type="button"
              variant={statusFilter === filter ? "primary" : "subtle"}
              className="min-h-9 w-auto px-3 py-1.5 text-xs font-semibold capitalize"
              onClick={() => setStatusFilter(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-4">
        {!rows ? (
          <LoadingSpinner />
        ) : (
          <Table
            rows={filteredRows}
            getKey={(row) => row._id}
            renderMobileCard={(row) => (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <Link
                    className="min-w-0 text-left font-bold text-teal-700 hover:text-teal-900"
                    to={`/diagnoses/${row._id}/edit`}
                  >
                    {row.icdCode} - {row.title}
                  </Link>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold capitalize text-slate-700">
                    {row.status}
                  </span>
                </div>
                <dl className="space-y-2">
                  <CardField label="Patient">
                    {row.patient ? `${row.patient.firstName} ${row.patient.lastName}` : "-"}
                  </CardField>
                  <CardField label="Doctor">{row.doctor?.fullName || "-"}</CardField>
                  <CardField label="Severity">{row.severity}</CardField>
                  <CardField label="Date">{formatDate(row.diagnosedDate)}</CardField>
                </dl>
              </div>
            )}
            columns={[
              {
                key: "title",
                label: "Diagnosis",
                render: (row) => (
                  <Link
                    className="font-bold text-teal-700 hover:text-teal-900"
                    to={`/diagnoses/${row._id}/edit`}
                  >
                    {row.icdCode} - {row.title}
                  </Link>
                ),
              },
              {
                key: "patient",
                label: "Patient",
                render: (row) =>
                  row.patient ? `${row.patient.firstName} ${row.patient.lastName}` : "-",
              },
              { key: "doctor", label: "Doctor", render: (row) => row.doctor?.fullName || "-" },
              { key: "severity", label: "Severity" },
              { key: "status", label: "Status" },
              {
                key: "diagnosedDate",
                label: "Date",
                render: (row) => formatDate(row.diagnosedDate),
              },
            ]}
          />
        )}
      </div>
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Add Diagnosis">
        <DiagnosisForm embedded onSaved={created} />
      </Modal>
    </>
  );
}
