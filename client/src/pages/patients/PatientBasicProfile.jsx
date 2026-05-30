import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { patientApi } from "../../api/patientApi.js";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { Panel } from "../shared/Field.jsx";

export default function PatientBasicProfile() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    patientApi.getBasic(id).then((res) => setPatient(res.item));
  }, [id]);

  if (!patient) return <LoadingSpinner />;

  return (
    <>
      <PageHeader
        title={`${patient.firstName} ${patient.lastName}`}
        description="Basic profile for reception desk use."
      />
      <Panel>
        <p className="text-lg font-bold">{patient.phone}</p>
        <p className="text-slate-600">{patient.address}</p>
        <p className="mt-4 text-slate-600">Doctor: {patient.assignedDoctor?.fullName || "-"}</p>
        <p className="text-slate-600">Status: {patient.registrationStatus}</p>
      </Panel>
    </>
  );
}
