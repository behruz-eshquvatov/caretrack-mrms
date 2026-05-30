import { FileText, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { patientApi } from "../../api/patientApi.js";
import Button from "../../components/common/Button.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { formatDate } from "../../utils/formatDate.js";
import { Panel } from "../shared/Field.jsx";

export default function PatientProfile() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [diagnoses, setDiagnoses] = useState([]);

  useEffect(() => {
    Promise.all([patientApi.get(id), patientApi.diagnoses(id)]).then(([p, d]) => {
      setPatient(p.item);
      setDiagnoses(d.items);
    });
  }, [id]);

  if (!patient) return <LoadingSpinner />;

  return (
    <>
      <PageHeader
        title={`${patient.firstName} ${patient.lastName}`}
        description={`Assigned to ${patient.assignedDoctor?.fullName || "No doctor"}`}
        action={
          <div className="flex flex-wrap gap-2">
            <Link className="flex-1 sm:flex-none" to={`/patients/${id}/edit`}>
              <Button variant="subtle">
                <Pencil size={18} />
                Edit
              </Button>
            </Link>
            <Link className="flex-1 sm:flex-none" to={`/reports/patients/${id}`}>
              <Button>
                <FileText size={18} />
                Report
              </Button>
            </Link>
          </div>
        }
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel>
          <h2 className="mb-3 text-xl font-bold">Demographics</h2>
          <p>{patient.gender}</p>
          <p className="text-slate-600">{formatDate(patient.dateOfBirth)}</p>
          <p className="text-slate-600">{patient.phone}</p>
          <p className="text-slate-600">{patient.address}</p>
        </Panel>
        <Panel>
          <h2 className="mb-3 text-xl font-bold">Emergency contact</h2>
          <p>{patient.emergencyContactName}</p>
          <p className="text-slate-600">{patient.emergencyContactPhone}</p>
        </Panel>
        <Panel>
          <h2 className="mb-3 text-xl font-bold">Clinical summary</h2>
          <p className="text-slate-600">{patient.clinicalNotesSummary || "No summary yet."}</p>
        </Panel>
        <Panel className="lg:col-span-3">
          <h2 className="mb-3 text-xl font-bold">Diagnosis history</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {diagnoses.map((item) => (
              <div key={item._id} className="rounded-lg bg-teal-50 p-4">
                <p className="font-bold">
                  {item.icdCode} - {item.title}
                </p>
                <p className="text-sm text-slate-600">
                  {item.severity} / {item.status}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
