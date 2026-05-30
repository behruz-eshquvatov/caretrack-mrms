import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { doctorApi } from "../../api/doctorApi.js";
import { patientApi } from "../../api/patientApi.js";
import { referralApi } from "../../api/referralApi.js";
import Button from "../../components/common/Button.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { Field, inputClass, Panel } from "../shared/Field.jsx";

export default function ReferralForm({ embedded = false, onSaved }) {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patient: "",
    fromDoctor: "",
    toDepartment: "",
    reason: "",
    priority: "normal",
  });
  useEffect(() => {
    patientApi.list({ limit: 100 }).then((res) => setPatients(res.items));
    doctorApi.list({ limit: 100 }).then((res) => setDoctors(res.items));
  }, []);
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const submit = async (event) => {
    event.preventDefault();
    await referralApi.create(form);
    if (onSaved) await onSaved();
    else navigate("/referrals");
  };
  const formFields = (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      <Field label="Patient">
        <select
          className={inputClass()}
          value={form.patient}
          onChange={(e) => update("patient", e.target.value)}
          required
        >
          <option value="">Choose patient</option>
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.firstName} {p.lastName}
            </option>
          ))}
        </select>
      </Field>
      <Field label="From Doctor">
        <select
          className={inputClass()}
          value={form.fromDoctor}
          onChange={(e) => update("fromDoctor", e.target.value)}
          required
        >
          <option value="">Choose doctor</option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.fullName}
            </option>
          ))}
        </select>
      </Field>
      <Field label="To Department">
        <input
          className={inputClass()}
          value={form.toDepartment}
          onChange={(e) => update("toDepartment", e.target.value)}
          required
        />
      </Field>
      <Field label="Reason">
        <input
          className={inputClass()}
          value={form.reason}
          onChange={(e) => update("reason", e.target.value)}
          required
        />
      </Field>
      <Field label="Priority">
        <select
          className={inputClass()}
          value={form.priority}
          onChange={(e) => update("priority", e.target.value)}
        >
          <option value="normal">Normal</option>
          <option value="urgent">Urgent</option>
        </select>
      </Field>
      <div className="md:col-span-2">
        <Button type="submit">Save referral</Button>
      </div>
    </form>
  );

  if (embedded) return formFields;

  return (
    <>
      <PageHeader title="New Referral" />
      <Panel>{formFields}</Panel>
    </>
  );
}
