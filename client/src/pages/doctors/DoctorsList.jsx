import { Edit, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { doctorApi } from "../../api/doctorApi.js";
import Button from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import Modal from "../../components/common/Modal.jsx";
import SearchInput from "../../components/common/SearchInput.jsx";
import Table, { CardField } from "../../components/common/Table.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { toast } from "../../components/ui/Toaster.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import { ROLES } from "../../utils/roles.js";
import DoctorForm from "./DoctorForm.jsx";

export default function DoctorsList() {
  const { can } = useAuth();
  const [rows, setRows] = useState(null);
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewDoctor, setViewDoctor] = useState(null);
  const [editDoctorId, setEditDoctorId] = useState(null);
  const debounced = useDebounce(search);

  useEffect(() => {
    doctorApi.list({ search: debounced }).then((res) => setRows(res.items));
  }, [debounced]);

  const remove = async (id) => {
    if (!confirm("Soft delete this doctor?")) return;
    try {
      await doctorApi.remove(id);
      setRows((current) => current.filter((item) => item._id !== id));
      toast.success("Doctor deleted");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete doctor");
    }
  };
  const formatStatus = (value) => value?.replaceAll("_", " ") || "-";

  const refresh = () => doctorApi.list({ search: debounced }).then((res) => setRows(res.items));
  const created = async () => {
    await refresh();
    setCreateOpen(false);
  };
  const statusFilters = ["all", "available", "unavailable", "on_leave"];
  const filteredRows =
    rows?.filter((row) => statusFilter === "all" || row.status?.toLowerCase() === statusFilter) ||
    [];
  const openDoctorView = async (id) => {
    try {
      const res = await doctorApi.get(id);
      setViewDoctor(res.item);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load doctor profile");
    }
  };

  return (
    <>
      <PageHeader
        title="Doctors"
        description="Search doctors, review departments and schedules."
        action={
          can(ROLES.ADMIN) ? (
            <Button onClick={() => setCreateOpen(true)}>
              <Plus size={18} />
              Add doctor
            </Button>
          ) : null
        }
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          className="w-full sm:w-96"
          placeholder="Search by name, email or specialty"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((filter) => (
            <Button
              key={filter}
              type="button"
              variant={statusFilter === filter ? "primary" : "subtle"}
              className="min-h-9 w-auto px-3 py-1.5 text-xs font-semibold"
              onClick={() => setStatusFilter(filter)}
            >
              {formatStatus(filter)}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-4">
        {!rows ? (
          <LoadingSpinner />
        ) : filteredRows.length === 0 ? (
          <EmptyState title="No doctors found" />
        ) : (
          <Table
            rows={filteredRows}
            getKey={(row) => row._id}
            renderMobileCard={(row) => (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <button
                    className="min-w-0 text-left font-bold text-teal-700 hover:text-teal-900"
                    onClick={() => openDoctorView(row._id)}
                  >
                    {row.fullName}
                  </button>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold capitalize text-slate-700">
                    {formatStatus(row.status)}
                  </span>
                </div>
                <dl className="space-y-2">
                  <CardField label="Specialty">{row.specialty}</CardField>
                  <CardField label="Department">{row.department}</CardField>
                  <CardField label="Phone">{row.phone}</CardField>
                </dl>
                <div className="border-t border-slate-100 pt-3">
                  {can(ROLES.ADMIN) ? (
                    <div className="flex flex-wrap gap-3">
                      <button
                        className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900"
                        onClick={() => setEditDoctorId(row._id)}
                      >
                        <Edit size={16} />
                        Edit
                      </button>
                      <button
                        className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700"
                        onClick={() => remove(row._id)}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  ) : (
                    <span className="text-slate-400">-</span>
                  )}
                </div>
              </div>
            )}
            columns={[
              {
                key: "fullName",
                label: "Doctor",
                render: (row) => (
                  <button
                    className="font-bold text-teal-700 hover:text-teal-900"
                    onClick={() => openDoctorView(row._id)}
                  >
                    {row.fullName}
                  </button>
                ),
              },
              { key: "specialty", label: "Specialty" },
              { key: "department", label: "Department" },
              { key: "phone", label: "Phone" },
              { key: "status", label: "Status", render: (row) => formatStatus(row.status) },
              {
                key: "actions",
                label: "Actions",
                render: (row) =>
                  can(ROLES.ADMIN) ? (
                    <div className="flex gap-2">
                      <button
                        className="cursor-pointer text-teal-700 hover:text-teal-900"
                        onClick={() => setEditDoctorId(row._id)}
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        className="cursor-pointer text-rose-600 hover:text-rose-700"
                        onClick={() => remove(row._id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ) : (
                    "-"
                  ),
              },
            ]}
          />
        )}
      </div>
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Add Doctor">
        <DoctorForm embedded onSaved={created} />
      </Modal>
      <Modal open={Boolean(editDoctorId)} onClose={() => setEditDoctorId(null)} title="Edit Doctor">
        {editDoctorId ? (
          <DoctorForm
            embedded
            doctorId={editDoctorId}
            onSaved={async () => {
              await refresh();
              setEditDoctorId(null);
              toast.success("Doctor updated");
            }}
          />
        ) : null}
      </Modal>
      <Modal
        open={Boolean(viewDoctor)}
        onClose={() => setViewDoctor(null)}
        title={viewDoctor?.fullName || "Doctor Profile"}
      >
        {viewDoctor ? (
          <div className="grid gap-2 text-sm">
            <p>
              <span className="font-semibold">Specialty:</span> {viewDoctor.specialty}
            </p>
            <p>
              <span className="font-semibold">Department:</span> {viewDoctor.department}
            </p>
            <p>
              <span className="font-semibold">Phone:</span> {viewDoctor.phone}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {viewDoctor.email}
            </p>
            <p>
              <span className="font-semibold">Status:</span> {formatStatus(viewDoctor.status)}
            </p>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
