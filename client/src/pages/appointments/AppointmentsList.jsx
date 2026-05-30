import { Ban, CalendarClock, Check, Plus, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { appointmentApi } from "../../api/appointmentApi.js";
import Button from "../../components/common/Button.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import Modal from "../../components/common/Modal.jsx";
import Table, { CardField } from "../../components/common/Table.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { toast } from "../../components/ui/Toaster.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { formatDate } from "../../utils/formatDate.js";
import { ROLES } from "../../utils/roles.js";
import AppointmentForm from "./AppointmentForm.jsx";

export default function AppointmentsList() {
  const { can } = useAuth();
  const [rows, setRows] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [rescheduleItem, setRescheduleItem] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState("");
  useEffect(() => {
    appointmentApi.list().then((res) => setRows(res.items));
  }, []);
  const refresh = () => appointmentApi.list().then((res) => setRows(res.items));
  const created = async () => {
    await refresh();
    setCreateOpen(false);
  };

  const statusBadge = (status) => {
    const tones = {
      scheduled: "bg-cyan-100 text-cyan-800",
      completed: "bg-emerald-100 text-emerald-800",
      cancelled: "bg-rose-100 text-rose-700",
      no_show: "bg-amber-100 text-amber-800",
    };
    const label = status.replaceAll("_", " ");
    return (
      <span
        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${tones[status] || "bg-slate-100 text-slate-600"}`}
      >
        {label}
      </span>
    );
  };

  const updateStatus = async (row, status) => {
    const prompts = {
      completed: "Mark this appointment as completed?",
      no_show: "Mark this appointment as no-show?",
      cancelled: "Cancel this appointment?",
    };
    if (prompts[status] && !confirm(prompts[status])) return;
    try {
      await appointmentApi.updateStatus(row._id, { status });
      await refresh();
      toast.success("Appointment status updated");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update appointment status");
    }
  };

  const openReschedule = (row) => {
    setRescheduleItem(row);
    setRescheduleDate(new Date(row.appointmentDate).toISOString().slice(0, 16));
  };

  const reschedule = async (event) => {
    event.preventDefault();
    if (!rescheduleItem?._id) return;
    if (!confirm("Reschedule this appointment?")) return;
    try {
      await appointmentApi.update(rescheduleItem._id, { appointmentDate: rescheduleDate });
      await refresh();
      setRescheduleItem(null);
      setRescheduleDate("");
      toast.success("Appointment rescheduled");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to reschedule appointment");
    }
  };

  const renderWorkflow = (row) => {
    if (row.status !== "scheduled") return <span className="text-slate-400">-</span>;
    if (can(ROLES.CLINICIAN) || can(ROLES.ADMIN)) {
      return (
        <div className="flex flex-wrap gap-2">
          <button
            className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800"
            onClick={() => updateStatus(row, "completed")}
          >
            <Check size={16} />
            Complete
          </button>
          <button
            className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-800"
            onClick={() => updateStatus(row, "no_show")}
          >
            <XCircle size={16} />
            No-show
          </button>
        </div>
      );
    }
    return <span className="text-slate-400">-</span>;
  };

  const renderActions = (row) => {
    const items = [];
    if ((can(ROLES.RECEPTIONIST) || can(ROLES.ADMIN)) && row.status === "scheduled") {
      items.push(
        <button
          key="reschedule"
          className="inline-flex items-center gap-1 text-cyan-700 hover:text-cyan-800"
          onClick={() => openReschedule(row)}
        >
          <CalendarClock size={16} />
          Reschedule
        </button>,
      );
      items.push(
        <button
          key="cancel"
          className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700"
          onClick={() => updateStatus(row, "cancelled")}
        >
          <Ban size={16} />
          Cancel
        </button>,
      );
    }
    if (items.length === 0) return <span className="text-slate-400">-</span>;
    return <div className="flex flex-wrap gap-2">{items}</div>;
  };

  return (
    <>
      <PageHeader
        title="Appointments"
        description="Patient visits, statuses and schedules."
        action={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus size={18} />
            New appointment
          </Button>
        }
      />
      <div>
        {!rows ? (
          <LoadingSpinner />
        ) : (
          <Table
            rows={rows}
            getKey={(row) => row._id}
            renderMobileCard={(row) => (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    className="min-w-0 text-left font-bold text-teal-700 hover:text-teal-900"
                    onClick={() => setSelectedAppointment(row)}
                  >
                    {row.patient ? `${row.patient.firstName} ${row.patient.lastName}` : "-"}
                  </button>
                  {statusBadge(row.status)}
                </div>
                <dl className="space-y-2">
                  <CardField label="Doctor">{row.doctor?.fullName || "-"}</CardField>
                  <CardField label="Date">
                    {formatDate(row.appointmentDate, { hour: "2-digit", minute: "2-digit" })}
                  </CardField>
                  <CardField label="Reason">{row.reason}</CardField>
                  <CardField label="Workflow">{renderWorkflow(row)}</CardField>
                </dl>
                <div className="border-t border-slate-100 pt-3">{renderActions(row)}</div>
              </div>
            )}
            columns={[
              {
                key: "patient",
                label: "Patient",
                render: (row) =>
                  row.patient ? (
                    <button
                      type="button"
                      className="text-teal-700 hover:text-teal-900"
                      onClick={() => setSelectedAppointment(row)}
                    >
                      {row.patient.firstName} {row.patient.lastName}
                    </button>
                  ) : (
                    "-"
                  ),
              },
              { key: "doctor", label: "Doctor", render: (row) => row.doctor?.fullName || "-" },
              {
                key: "appointmentDate",
                label: "Date",
                render: (row) =>
                  formatDate(row.appointmentDate, { hour: "2-digit", minute: "2-digit" }),
              },
              { key: "reason", label: "Reason" },
              { key: "status", label: "Status", render: (row) => statusBadge(row.status) },
              { key: "workflow", label: "Workflow", render: (row) => renderWorkflow(row) },
              { key: "actions", label: "Actions", render: (row) => renderActions(row) },
            ]}
          />
        )}
      </div>
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Appointment">
        <AppointmentForm embedded onSaved={created} />
      </Modal>
      <Modal
        open={Boolean(selectedAppointment)}
        onClose={() => setSelectedAppointment(null)}
        title="Appointment Details"
      >
        {selectedAppointment ? (
          <div className="grid gap-2 text-sm">
            <p>
              <span className="font-semibold">Patient:</span>{" "}
              {selectedAppointment.patient
                ? `${selectedAppointment.patient.firstName} ${selectedAppointment.patient.lastName}`
                : "-"}
            </p>
            <p>
              <span className="font-semibold">Doctor:</span>{" "}
              {selectedAppointment.doctor?.fullName || "-"}
            </p>
            <p>
              <span className="font-semibold">Date:</span>{" "}
              {formatDate(selectedAppointment.appointmentDate, {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p>
              <span className="font-semibold">Reason:</span> {selectedAppointment.reason}
            </p>
            <p>
              <span className="font-semibold">Status:</span> {selectedAppointment.status}
            </p>
          </div>
        ) : null}
      </Modal>
      <Modal
        open={Boolean(rescheduleItem)}
        onClose={() => setRescheduleItem(null)}
        title="Reschedule Appointment"
      >
        <form className="grid gap-3" onSubmit={reschedule}>
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            type="datetime-local"
            value={rescheduleDate}
            onChange={(e) => setRescheduleDate(e.target.value)}
            required
          />
          <Button type="submit">Save</Button>
        </form>
      </Modal>
    </>
  );
}
