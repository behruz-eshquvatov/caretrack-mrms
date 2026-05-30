import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doctorApi } from "../../api/doctorApi.js";
import Button from "../../components/common/Button.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { Field, inputClass, Panel } from "../shared/Field.jsx";

const blank = {
  fullName: "",
  specialty: "",
  department: "",
  phone: "",
  email: "",
  status: "available",
  schedule: [
    { dayOfWeek: "Monday", startTime: "09:00", endTime: "15:00" },
    { dayOfWeek: "Wednesday", startTime: "09:00", endTime: "15:00" },
  ],
};

export default function DoctorForm({ embedded = false, onSaved, doctorId }) {
  const { id } = useParams();
  const targetId = doctorId || id;
  const navigate = useNavigate();
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(Boolean(targetId));

  useEffect(() => {
    if (!targetId) return;
    doctorApi.get(targetId).then((res) => {
      setForm({ ...blank, ...res.item });
      setLoading(false);
    });
  }, [targetId]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (targetId) await doctorApi.update(targetId, form);
    else await doctorApi.create(form);
    if (onSaved) await onSaved();
    else navigate("/doctors");
  };

  if (loading) return <LoadingSpinner />;

  const formFields = (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      {["fullName", "specialty", "department", "phone", "email"].map((field) => (
        <Field key={field} label={field.replace(/([A-Z])/g, " $1")}>
          <input
            className={inputClass()}
            value={form[field]}
            onChange={(e) => update(field, e.target.value)}
            required
          />
        </Field>
      ))}
      <Field label="Status">
        <select
          className={inputClass()}
          value={form.status}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
          <option value="on_leave">On leave</option>
        </select>
      </Field>
      <div className="md:col-span-2">
        <Button type="submit">Save doctor</Button>
      </div>
    </form>
  );

  if (embedded) return formFields;

  return (
    <>
      <PageHeader
        title={targetId ? "Edit Doctor" : "New Doctor"}
        description="Doctor profile, department and weekly availability."
      />
      <Panel>{formFields}</Panel>
    </>
  );
}
