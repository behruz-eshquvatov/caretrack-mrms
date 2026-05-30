import { Check, FilePlus2, Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { patientApi } from "../../api/patientApi.js";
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
import { formatDate } from "../../utils/formatDate.js";
import { ROLES } from "../../utils/roles.js";
import DiagnosisForm from "../diagnoses/DiagnosisForm.jsx";
import PatientForm from "./PatientForm.jsx";

export default function PatientsList() {
  const { can } = useAuth();
  const [rows, setRows] = useState(null);
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [contactEditOpen, setContactEditOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [viewPatient, setViewPatient] = useState(null);
  const [editPatientId, setEditPatientId] = useState(null);
  const [diagnosisPatient, setDiagnosisPatient] = useState(null);
  const [contactForm, setContactForm] = useState({
    phone: "",
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
  });
  const debounced = useDebounce(search);

  useEffect(() => {
    patientApi.list({ search: debounced }).then((res) => setRows(res.items));
  }, [debounced]);

  const remove = async (id) => {
    if (!confirm("Soft delete this patient?")) return;
    try {
      await patientApi.remove(id);
      setRows((current) => current.filter((item) => item._id !== id));
      toast.success("Patient deleted");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete patient");
    }
  };

  const approve = async (id) => {
    if (!confirm("Approve this patient registration?")) return;
    try {
      await patientApi.approve(id);
      await refresh();
      toast.success("Patient approved");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to approve patient");
    }
  };

  const reject = async (id) => {
    if (!confirm("Reject this patient registration?")) return;
    try {
      await patientApi.reject(id);
      await refresh();
      toast.success("Patient rejected");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to reject patient");
    }
  };

  const refresh = () => patientApi.list({ search: debounced }).then((res) => setRows(res.items));
  const created = async () => {
    await refresh();
    setCreateOpen(false);
  };
  const statusFilters = ["all", "pending", "approved", "rejected"];
  const filteredRows =
    rows?.filter(
      (row) => statusFilter === "all" || row.registrationStatus?.toLowerCase() === statusFilter,
    ) || [];
  const openContactEdit = (row) => {
    setSelectedPatient(row);
    setContactForm({
      phone: row.phone || "",
      address: row.address || "",
      emergencyContactName: row.emergencyContactName || "",
      emergencyContactPhone: row.emergencyContactPhone || "",
    });
    setContactEditOpen(true);
  };

  const openPatientView = async (row, basic = false) => {
    try {
      const res = basic ? await patientApi.getBasic(row._id) : await patientApi.get(row._id);
      setViewPatient({ ...res.item, basic });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load patient profile");
    }
  };

  const saveContact = async (event) => {
    event.preventDefault();
    if (!selectedPatient?._id) return;
    try {
      await patientApi.updateContact(selectedPatient._id, contactForm);
      await refresh();
      setContactEditOpen(false);
      setSelectedPatient(null);
      toast.success("Contact details updated");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update contact details");
    }
  };

  const statusBadge = (status) => {
    const tones = {
      pending: "bg-amber-100 text-amber-800",
      approved: "bg-emerald-100 text-emerald-800",
      rejected: "bg-rose-100 text-rose-700",
    };
    return (
      <span
        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${tones[status] || "bg-slate-100 text-slate-600"}`}
      >
        {status}
      </span>
    );
  };

  const renderReview = (row) => {
    if (can(ROLES.ADMIN)) {
      if (row.registrationStatus !== "pending") return <span className="text-slate-400">-</span>;
      return (
        <div className="flex flex-wrap gap-2">
          <button
            className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800"
            onClick={() => approve(row._id)}
          >
            <Check size={16} />
            Approve
          </button>
          <button
            className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-800"
            onClick={() => reject(row._id)}
          >
            <X size={16} />
            Reject
          </button>
        </div>
      );
    }
    return <span className="text-slate-400">-</span>;
  };

  const renderActions = (row) => {
    if (can(ROLES.ADMIN)) {
      return (
        <div className="flex flex-wrap gap-2">
          <button
            className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900"
            onClick={() => setEditPatientId(row._id)}
          >
            <Pencil size={16} />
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
      );
    }

    if (can(ROLES.CLINICIAN)) {
      return (
        <div className="flex flex-wrap gap-2">
          {row.registrationStatus === "approved" ? (
            <button
              type="button"
              title="Add diagnosis"
              className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800"
              onClick={() => setDiagnosisPatient(row)}
            >
              <FilePlus2 size={18} />
              <span>Add Diagnosis</span>
            </button>
          ) : (
            <span className="text-slate-400">-</span>
          )}
        </div>
      );
    }

    return (
      <div className="flex flex-wrap gap-2">
        <button className="text-cyan-700 hover:text-cyan-800" onClick={() => openContactEdit(row)}>
          Edit Contact
        </button>
      </div>
    );
  };

  return (
    <>
      <PageHeader
        title="Patients"
        description="Search patient records and review registration status."
        action={
          can(ROLES.ADMIN, ROLES.RECEPTIONIST) ? (
            <Button onClick={() => setCreateOpen(true)}>
              <Plus size={18} />
              Add patient
            </Button>
          ) : null
        }
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          className="w-full sm:w-96"
          placeholder="Search by name or phone"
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
        ) : filteredRows.length === 0 ? (
          <EmptyState title="No patients found" />
        ) : (
          <Table
            rows={filteredRows}
            getKey={(row) => row._id}
            renderMobileCard={(row) => (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <button
                    className="min-w-0 text-left font-bold text-teal-700 hover:text-teal-900"
                    onClick={() => openPatientView(row, can(ROLES.RECEPTIONIST))}
                  >
                    {row.firstName} {row.lastName}
                  </button>
                  {statusBadge(row.registrationStatus)}
                </div>
                <dl className="space-y-2">
                  <CardField label="Phone">{row.phone}</CardField>
                  <CardField label="DOB">{formatDate(row.dateOfBirth)}</CardField>
                  <CardField label="Doctor">{row.assignedDoctor?.fullName || "-"}</CardField>
                  <CardField label="Review">{renderReview(row)}</CardField>
                </dl>
                <div className="border-t border-slate-100 pt-3">{renderActions(row)}</div>
              </div>
            )}
            columns={[
              {
                key: "name",
                label: "Patient",
                render: (row) => (
                  <button
                    className="font-bold text-teal-700 hover:text-teal-900"
                    onClick={() => openPatientView(row, can(ROLES.RECEPTIONIST))}
                  >
                    {row.firstName} {row.lastName}
                  </button>
                ),
              },
              { key: "phone", label: "Phone" },
              { key: "dateOfBirth", label: "DOB", render: (row) => formatDate(row.dateOfBirth) },
              {
                key: "assignedDoctor",
                label: "Doctor",
                render: (row) => row.assignedDoctor?.fullName || "-",
              },
              {
                key: "registrationStatus",
                label: "Status",
                render: (row) => statusBadge(row.registrationStatus),
              },
              {
                key: "review",
                label: "Review",
                render: (row) => renderReview(row),
              },
              {
                key: "actions",
                label: "Actions",
                render: (row) => renderActions(row),
              },
            ]}
          />
        )}
      </div>
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Add Patient">
        <PatientForm embedded onSaved={created} />
      </Modal>
      <Modal
        open={contactEditOpen}
        onClose={() => setContactEditOpen(false)}
        title={`Edit Contact${selectedPatient ? ` - ${selectedPatient.firstName} ${selectedPatient.lastName}` : ""}`}
      >
        <form className="grid gap-3 md:grid-cols-2" onSubmit={saveContact}>
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            value={contactForm.phone}
            onChange={(e) => setContactForm((cur) => ({ ...cur, phone: e.target.value }))}
            placeholder="Phone"
            required
          />
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            value={contactForm.emergencyContactPhone}
            onChange={(e) =>
              setContactForm((cur) => ({ ...cur, emergencyContactPhone: e.target.value }))
            }
            placeholder="Emergency phone"
            required
          />
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm md:col-span-2"
            value={contactForm.emergencyContactName}
            onChange={(e) =>
              setContactForm((cur) => ({ ...cur, emergencyContactName: e.target.value }))
            }
            placeholder="Emergency contact name"
            required
          />
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm md:col-span-2"
            value={contactForm.address}
            onChange={(e) => setContactForm((cur) => ({ ...cur, address: e.target.value }))}
            placeholder="Address"
            required
          />
          <div className="md:col-span-2">
            <Button type="submit">Save Contact</Button>
          </div>
        </form>
      </Modal>
      <Modal
        open={Boolean(editPatientId)}
        onClose={() => setEditPatientId(null)}
        title="Edit Patient"
      >
        {editPatientId ? (
          <PatientForm
            embedded
            patientId={editPatientId}
            onSaved={async () => {
              await refresh();
              setEditPatientId(null);
              toast.success("Patient updated");
            }}
          />
        ) : null}
      </Modal>
      <Modal
        open={Boolean(viewPatient)}
        onClose={() => setViewPatient(null)}
        title={viewPatient ? `${viewPatient.firstName} ${viewPatient.lastName}` : "Patient Profile"}
      >
        {viewPatient ? (
          <div className="grid gap-2 text-sm">
            <p>
              <span className="font-semibold">Status:</span> {viewPatient.registrationStatus}
            </p>
            <p>
              <span className="font-semibold">Phone:</span> {viewPatient.phone}
            </p>
            <p>
              <span className="font-semibold">Address:</span> {viewPatient.address}
            </p>
            {viewPatient.basic ? null : (
              <>
                <p>
                  <span className="font-semibold">Date of Birth:</span>{" "}
                  {viewPatient.dateOfBirth ? formatDate(viewPatient.dateOfBirth) : "-"}
                </p>
                <p>
                  <span className="font-semibold">Gender:</span> {viewPatient.gender}
                </p>
                <p>
                  <span className="font-semibold">Assigned Doctor:</span>{" "}
                  {viewPatient.assignedDoctor?.fullName || "-"}
                </p>
                <p>
                  <span className="font-semibold">Emergency Contact:</span>{" "}
                  {viewPatient.emergencyContactName || "-"} /{" "}
                  {viewPatient.emergencyContactPhone || "-"}
                </p>
              </>
            )}
          </div>
        ) : null}
      </Modal>
      <Modal
        open={Boolean(diagnosisPatient)}
        onClose={() => setDiagnosisPatient(null)}
        title={
          diagnosisPatient
            ? `Add Diagnosis - ${diagnosisPatient.firstName} ${diagnosisPatient.lastName}`
            : "Add Diagnosis"
        }
      >
        {diagnosisPatient ? (
          <DiagnosisForm
            embedded
            defaultPatientId={diagnosisPatient._id}
            lockPatient
            onSaved={async () => {
              setDiagnosisPatient(null);
              toast.success("Diagnosis saved");
            }}
          />
        ) : null}
      </Modal>
    </>
  );
}
