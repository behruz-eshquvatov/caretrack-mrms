import { Check, CheckCheck, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { referralApi } from "../../api/referralApi.js";
import Button from "../../components/common/Button.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import Modal from "../../components/common/Modal.jsx";
import Table, { CardField } from "../../components/common/Table.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { toast } from "../../components/ui/Toaster.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { ROLES } from "../../utils/roles.js";
import ReferralForm from "./ReferralForm.jsx";

export default function ReferralsList() {
  const { can } = useAuth();
  const [rows, setRows] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedReferral, setSelectedReferral] = useState(null);
  useEffect(() => {
    referralApi.list().then((res) => setRows(res.items));
  }, []);
  const refresh = () => referralApi.list().then((res) => setRows(res.items));
  const created = async () => {
    await refresh();
    setCreateOpen(false);
  };
  const updateStatus = async (row, nextStatus) => {
    if (nextStatus === "accepted" && !confirm("Accept this referral?")) return;
    if (nextStatus === "completed" && !confirm("Mark this referral as completed?")) return;
    try {
      await referralApi.updateStatus(row._id, { status: nextStatus });
      await refresh();
      toast.success(
        nextStatus === "accepted" ? "Referral accepted" : "Referral marked as completed",
      );
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update referral status");
    }
  };

  const statusBadge = (status) => {
    const tones = {
      pending: "bg-amber-100 text-amber-800",
      accepted: "bg-cyan-100 text-cyan-800",
      completed: "bg-emerald-100 text-emerald-800",
    };
    return (
      <span
        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${tones[status] || "bg-slate-100 text-slate-600"}`}
      >
        {status}
      </span>
    );
  };

  const renderWorkflow = (row) => {
    if (!(can(ROLES.ADMIN) || can(ROLES.CLINICIAN))) return "-";
    if (row.status === "pending") {
      return (
        <button
          type="button"
          title="Accept referral"
          className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800"
          onClick={() => updateStatus(row, "accepted")}
        >
          <Check size={18} />
          <span>Accept</span>
        </button>
      );
    }
    if (row.status === "accepted") {
      return (
        <button
          type="button"
          title="Complete referral"
          className="inline-flex items-center gap-1 text-cyan-700 hover:text-cyan-800"
          onClick={() => updateStatus(row, "completed")}
        >
          <CheckCheck size={18} />
          <span>Complete</span>
        </button>
      );
    }
    return <span className="text-slate-400">-</span>;
  };

  const renderActions = (row) => {
    if (!(can(ROLES.ADMIN) || can(ROLES.CLINICIAN))) return "-";
    return <span className="text-slate-400">-</span>;
  };

  return (
    <>
      <PageHeader
        title="Referrals"
        description="Inter-department referrals and priority tracking."
        action={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus size={18} />
            New referral
          </Button>
        }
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
                <button
                  type="button"
                  className="min-w-0 text-left font-bold text-teal-700 hover:text-teal-900"
                  onClick={() => setSelectedReferral(row)}
                >
                  {row.patient ? `${row.patient.firstName} ${row.patient.lastName}` : "-"}
                </button>
                {statusBadge(row.status)}
              </div>
              <dl className="space-y-2">
                <CardField label="From">{row.fromDoctor?.fullName || "-"}</CardField>
                <CardField label="To">{row.toDepartment}</CardField>
                <CardField label="Priority">{row.priority}</CardField>
                <CardField label="Workflow">{renderWorkflow(row)}</CardField>
              </dl>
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
                    onClick={() => setSelectedReferral(row)}
                  >
                    {row.patient.firstName} {row.patient.lastName}
                  </button>
                ) : (
                  "-"
                ),
            },
            { key: "fromDoctor", label: "From", render: (row) => row.fromDoctor?.fullName || "-" },
            { key: "toDepartment", label: "To Department" },
            { key: "priority", label: "Priority" },
            { key: "status", label: "Status", render: (row) => statusBadge(row.status) },
            { key: "workflow", label: "Workflow", render: (row) => renderWorkflow(row) },
            { key: "actions", label: "Actions", render: (row) => renderActions(row) },
          ]}
        />
      )}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Referral">
        <ReferralForm embedded onSaved={created} />
      </Modal>
      <Modal
        open={Boolean(selectedReferral)}
        onClose={() => setSelectedReferral(null)}
        title="Referral Details"
      >
        {selectedReferral ? (
          <div className="grid gap-2 text-sm">
            <p>
              <span className="font-semibold">Patient:</span>{" "}
              {selectedReferral.patient
                ? `${selectedReferral.patient.firstName} ${selectedReferral.patient.lastName}`
                : "-"}
            </p>
            <p>
              <span className="font-semibold">From Doctor:</span>{" "}
              {selectedReferral.fromDoctor?.fullName || "-"}
            </p>
            <p>
              <span className="font-semibold">To Department:</span> {selectedReferral.toDepartment}
            </p>
            <p>
              <span className="font-semibold">Priority:</span> {selectedReferral.priority}
            </p>
            <p>
              <span className="font-semibold">Status:</span> {selectedReferral.status}
            </p>
            <p>
              <span className="font-semibold">Reason:</span> {selectedReferral.reason}
            </p>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
