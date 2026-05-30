import { useEffect, useState } from "react";
import { userApi } from "../../api/userApi.js";
import Button from "../../components/common/Button.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import Modal from "../../components/common/Modal.jsx";
import Table, { CardField } from "../../components/common/Table.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { toast } from "../../components/ui/Toaster.jsx";
import { formatDate } from "../../utils/formatDate.js";
import { ROLES } from "../../utils/roles.js";

export default function UsersList() {
  const [rows, setRows] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [createForm, setCreateForm] = useState({
    fullName: "",
    email: "",
    role: ROLES.CLINICIAN,
    password: "",
  });
  const [newPassword, setNewPassword] = useState("");

  const refresh = () => userApi.list().then((res) => setRows(res.items));

  useEffect(() => {
    refresh();
  }, []);

  const createUser = async (event) => {
    event.preventDefault();
    try {
      await userApi.create(createForm);
      await refresh();
      setCreateOpen(false);
      setCreateForm({ fullName: "", email: "", role: ROLES.CLINICIAN, password: "" });
      toast.success("Staff account created");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to create account");
    }
  };

  const resetPassword = async (event) => {
    event.preventDefault();
    if (!selectedUser?._id) return;
    try {
      await userApi.resetPassword(selectedUser._id, { password: newPassword });
      setResetOpen(false);
      setSelectedUser(null);
      setNewPassword("");
      toast.success("Password reset");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to reset password");
    }
  };

  const deactivate = async (user) => {
    if (!confirm(`Deactivate ${user.email}?`)) return;
    try {
      await userApi.remove(user._id);
      await refresh();
      toast.success("User deactivated");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to deactivate user");
    }
  };

  return (
    <>
      <PageHeader
        title="Users"
        description="Admin managed staff accounts and roles."
        action={<Button onClick={() => setCreateOpen(true)}>Create account</Button>}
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
                <h2 className="min-w-0 font-bold text-slate-900">{row.fullName}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    row.isActive ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {row.isActive ? "Active" : "Inactive"}
                </span>
              </div>
              <dl className="space-y-2">
                <CardField label="Email">{row.email}</CardField>
                <CardField label="Role">{row.role}</CardField>
                <CardField label="Created">{formatDate(row.createdAt)}</CardField>
              </dl>
              <div className="border-t border-slate-100 pt-3">
                {row.isActive ? (
                  <div className="flex flex-wrap gap-3">
                    <button
                      className="text-teal-700 hover:text-teal-900"
                      onClick={() => {
                        setSelectedUser(row);
                        setResetOpen(true);
                      }}
                    >
                      Reset Password
                    </button>
                    <button
                      className="text-rose-600 hover:text-rose-700"
                      onClick={() => deactivate(row)}
                    >
                      Deactivate
                    </button>
                  </div>
                ) : (
                  <span className="text-slate-400">-</span>
                )}
              </div>
            </div>
          )}
          columns={[
            { key: "fullName", label: "Name" },
            { key: "email", label: "Email" },
            { key: "role", label: "Role" },
            { key: "isActive", label: "Active", render: (row) => (row.isActive ? "Yes" : "No") },
            { key: "createdAt", label: "Created", render: (row) => formatDate(row.createdAt) },
            {
              key: "actions",
              label: "Actions",
              render: (row) =>
                row.isActive ? (
                  <div className="flex flex-wrap gap-2">
                    <button
                      className="text-teal-700 hover:text-teal-900"
                      onClick={() => {
                        setSelectedUser(row);
                        setResetOpen(true);
                      }}
                    >
                      Reset Password
                    </button>
                    <button
                      className="text-rose-600 hover:text-rose-700"
                      onClick={() => deactivate(row)}
                    >
                      Deactivate
                    </button>
                  </div>
                ) : (
                  "-"
                ),
            },
          ]}
        />
      )}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Staff Account">
        <form className="grid gap-3" onSubmit={createUser}>
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            placeholder="Full name"
            value={createForm.fullName}
            onChange={(e) => setCreateForm((cur) => ({ ...cur, fullName: e.target.value }))}
            required
          />
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            type="email"
            placeholder="Email"
            value={createForm.email}
            onChange={(e) => setCreateForm((cur) => ({ ...cur, email: e.target.value }))}
            required
          />
          <select
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            value={createForm.role}
            onChange={(e) => setCreateForm((cur) => ({ ...cur, role: e.target.value }))}
          >
            <option value={ROLES.CLINICIAN}>Clinician</option>
            <option value={ROLES.RECEPTIONIST}>Receptionist</option>
            <option value={ROLES.ADMIN}>Admin</option>
          </select>
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            type="password"
            placeholder="Password (min 8 chars)"
            value={createForm.password}
            onChange={(e) => setCreateForm((cur) => ({ ...cur, password: e.target.value }))}
            required
          />
          <Button type="submit">Create</Button>
        </form>
      </Modal>
      <Modal
        open={resetOpen}
        onClose={() => {
          setResetOpen(false);
          setSelectedUser(null);
          setNewPassword("");
        }}
        title={`Reset Password${selectedUser ? ` - ${selectedUser.email}` : ""}`}
      >
        <form className="grid gap-3" onSubmit={resetPassword}>
          <input
            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            type="password"
            placeholder="New password (min 8 chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <Button type="submit">Reset Password</Button>
        </form>
      </Modal>
    </>
  );
}
