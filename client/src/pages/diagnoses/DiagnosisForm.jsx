import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { diagnosisApi } from "../../api/diagnosisApi.js";
import { doctorApi } from "../../api/doctorApi.js";
import { patientApi } from "../../api/patientApi.js";
import Button from "../../components/common/Button.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { Field, inputClass, Panel, textareaClass } from "../shared/Field.jsx";

const blank = {
  patient: "",
  doctor: "",
  icdCode: "",
  title: "",
  description: "",
  severity: "mild",
  status: "active",
  diagnosedDate: "",
  notes: "",
};

export default function DiagnosisForm({
  embedded = false,
  onSaved,
  defaultPatientId = "",
  lockPatient = false,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(blank);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    patientApi.list({ limit: 100 }).then((res) => setPatients(res.items));
    doctorApi.list({ limit: 100 }).then((res) => setDoctors(res.items));
    if (id)
      diagnosisApi.get(id).then((res) =>
        setForm({
          ...blank,
          ...res.item,
          patient: res.item.patient?._id,
          doctor: res.item.doctor?._id,
          diagnosedDate: res.item.diagnosedDate?.slice(0, 10),
        }),
      );
  }, [id]);

  useEffect(() => {
    if (!id && defaultPatientId) {
      setForm((current) => ({ ...current, patient: defaultPatientId }));
    }
  }, [id, defaultPatientId]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const submit = async (event) => {
    event.preventDefault();
    if (id) await diagnosisApi.update(id, form);
    else await diagnosisApi.create(form);
    if (onSaved) await onSaved();
    else navigate("/diagnoses");
  };

  const formFields = (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      <Field label="Patient">
        <select
          className={inputClass()}
          value={form.patient}
          onChange={(e) => update("patient", e.target.value)}
          disabled={lockPatient}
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
      <Field label="Doctor">
        <select
          className={inputClass()}
          value={form.doctor}
          onChange={(e) => update("doctor", e.target.value)}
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
      {["icdCode", "title", "diagnosedDate"].map((field) => (
        <Field key={field} label={field.replace(/([A-Z])/g, " $1")}>
          <input
            className={inputClass()}
            type={field === "diagnosedDate" ? "date" : "text"}
            value={form[field] || ""}
            onChange={(e) => update(field, e.target.value)}
            required
          />
        </Field>
      ))}
      <Field label="Severity">
        <select
          className={inputClass()}
          value={form.severity}
          onChange={(e) => update("severity", e.target.value)}
        >
          <option value="mild">Mild</option>
          <option value="moderate">Moderate</option>
          <option value="severe">Severe</option>
          <option value="critical">Critical</option>
        </select>
      </Field>
      <Field label="Status">
        <select
          className={inputClass()}
          value={form.status}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="active">Active</option>
          <option value="resolved">Resolved</option>
          <option value="chronic">Chronic</option>
        </select>
      </Field>
      <div className="md:col-span-2">
        <Field label="Description">
          <textarea
            className={textareaClass()}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            required
          />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="Notes">
          <textarea
            className={textareaClass()}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Button type="submit">Save diagnosis</Button>
      </div>
    </form>
  );

  if (embedded) return formFields;

  return (
    <>
      <PageHeader title={id ? "Edit Diagnosis" : "New Diagnosis"} />
      <Panel>{formFields}</Panel>
    </>
  );
}
