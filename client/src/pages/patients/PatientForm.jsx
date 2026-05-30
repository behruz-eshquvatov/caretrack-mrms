import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doctorApi } from "../../api/doctorApi.js";
import { patientApi } from "../../api/patientApi.js";
import Button from "../../components/common/Button.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { Field, inputClass, Panel, textareaClass } from "../shared/Field.jsx";

const blank = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "Female",
  phone: "",
  address: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
  assignedDoctor: "",
  registrationStatus: "pending",
  clinicalNotesSummary: "",
};

export default function PatientForm({ embedded = false, onSaved, patientId }) {
  const { id } = useParams();
  const targetId = patientId || id;
  const navigate = useNavigate();
  const [form, setForm] = useState(blank);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(Boolean(targetId));

  useEffect(() => {
    doctorApi.list({ limit: 100 }).then((res) => setDoctors(res.items));
    if (targetId) {
      patientApi.get(targetId).then((res) => {
        const item = res.item;
        setForm({
          ...blank,
          ...item,
          assignedDoctor: item.assignedDoctor?._id || item.assignedDoctor,
          dateOfBirth: item.dateOfBirth?.slice(0, 10) || "",
        });
        setLoading(false);
      });
    }
  }, [targetId]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (targetId) await patientApi.update(targetId, form);
    else await patientApi.create(form);
    if (onSaved) await onSaved();
    else navigate("/patients");
  };

  if (loading) return <LoadingSpinner />;

  const formFields = (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      {[
        "firstName",
        "lastName",
        "dateOfBirth",
        "phone",
        "address",
        "emergencyContactName",
        "emergencyContactPhone",
      ].map((field) => (
        <Field key={field} label={field.replace(/([A-Z])/g, " $1")}>
          <input
            className={inputClass()}
            type={field === "dateOfBirth" ? "date" : "text"}
            value={form[field]}
            onChange={(e) => update(field, e.target.value)}
            required
          />
        </Field>
      ))}
      <Field label="Gender">
        <select
          className={inputClass()}
          value={form.gender}
          onChange={(e) => update("gender", e.target.value)}
        >
          <option>Female</option>
          <option>Male</option>
          <option>Other</option>
        </select>
      </Field>
      <Field label="Assigned Doctor">
        <select
          className={inputClass()}
          value={form.assignedDoctor}
          onChange={(e) => update("assignedDoctor", e.target.value)}
          required
        >
          <option value="">Choose doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor._id} value={doctor._id}>
              {doctor.fullName}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Registration Status">
        <select
          className={inputClass()}
          value={form.registrationStatus}
          onChange={(e) => update("registrationStatus", e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </Field>
      <div className="md:col-span-2">
        <Field label="Clinical Notes Summary">
          <textarea
            className={textareaClass()}
            value={form.clinicalNotesSummary}
            onChange={(e) => update("clinicalNotesSummary", e.target.value)}
          />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Button type="submit">Save patient</Button>
      </div>
    </form>
  );

  if (embedded) return formFields;

  return (
    <>
      <PageHeader
        title={targetId ? "Edit Patient" : "Register Patient"}
        description="Demographics, contacts, assigned doctor and clinical summary."
      />
      <Panel>{formFields}</Panel>
    </>
  );
}
