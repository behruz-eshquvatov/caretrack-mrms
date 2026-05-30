import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doctorApi } from "../../api/doctorApi.js";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { Panel } from "../shared/Field.jsx";

export default function DoctorProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    Promise.all([doctorApi.get(id), doctorApi.patients(id).catch(() => ({ items: [] }))]).then(
      ([doctor, patientList]) => {
        setData(doctor.item);
        setPatients(patientList.items);
      },
    );
  }, [id]);

  if (!data) return <LoadingSpinner />;

  return (
    <>
      <PageHeader title={data.fullName} description={`${data.specialty} - ${data.department}`} />
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel>
          <h2 className="mb-3 text-xl font-bold">Contact</h2>
          <p>{data.email}</p>
          <p className="text-slate-600">{data.phone}</p>
        </Panel>
        <Panel>
          <h2 className="mb-3 text-xl font-bold">Assigned patients</h2>
          <p className="text-4xl font-bold">{patients.length}</p>
        </Panel>
        <Panel className="lg:col-span-3">
          <h2 className="mb-3 text-xl font-bold">Schedule</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {data.schedule?.map((slot) => (
              <div
                key={`${slot.dayOfWeek}-${slot.startTime}`}
                className="rounded-lg bg-teal-50 p-3"
              >
                <p className="font-bold">{slot.dayOfWeek}</p>
                <p className="text-slate-600">
                  {slot.startTime} - {slot.endTime}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
