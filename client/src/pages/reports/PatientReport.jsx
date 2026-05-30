import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { reportApi } from "../../api/reportApi.js";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { formatDate } from "../../utils/formatDate.js";
import { Panel } from "../shared/Field.jsx";

export default function PatientReport() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  useEffect(() => {
    reportApi.patient(id).then((res) => setReport(res.report));
  }, [id]);
  if (!report) return <LoadingSpinner />;
  return (
    <>
      <PageHeader
        title="Patient Report"
        description={`${report.patient.firstName} ${report.patient.lastName}`}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <h2 className="mb-3 text-xl font-bold">Patient</h2>
          <p>{report.patient.phone}</p>
          <p className="text-slate-600">{report.patient.address}</p>
          <p className="text-slate-600">Doctor: {report.patient.assignedDoctor?.fullName}</p>
        </Panel>
        <Panel>
          <h2 className="mb-3 text-xl font-bold">Summary</h2>
          <p className="text-slate-600">{report.patient.clinicalNotesSummary || "No summary."}</p>
        </Panel>
        <Panel className="lg:col-span-2">
          <h2 className="mb-3 text-xl font-bold">Diagnoses</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {report.diagnoses.map((item) => (
              <div key={item._id} className="rounded-lg bg-teal-50 p-4">
                <p className="font-bold">
                  {item.icdCode} - {item.title}
                </p>
                <p className="text-sm text-slate-600">
                  {formatDate(item.diagnosedDate)} / {item.severity}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
