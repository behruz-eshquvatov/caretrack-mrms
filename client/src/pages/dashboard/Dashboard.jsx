import {
  Activity,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { reportApi } from "../../api/reportApi.js";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import PageHeader from "../../components/layout/PageHeader.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { ROLES } from "../../utils/roles.js";
import { formatDate } from "../../utils/formatDate.js";
import { Panel } from "../shared/Field.jsx";

function MetricCard({ label, value, icon: Icon }) {
  return (
    <Panel className="flex h-full min-w-[240px] flex-col justify-between sm:min-w-[260px]">
      <div className="mb-4 flex flex-col gap-2">
        <Icon className="min-w-fit text-teal-600" size={24} />
        <p className="text-sm font-semibold text-slate-600">{label}</p>
      </div>
      <p className="text-right text-4xl font-bold text-slate-950">{value ?? 0}</p>
    </Panel>
  );
}

function MetricsSlider({ cards }) {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex snap-x gap-4 overflow-x-auto pb-2 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card) => (
          <div key={card.key} className="snap-start">
            <MetricCard label={card.label} value={card.value} icon={card.icon} />
          </div>
        ))}
      </div>
      {cards.length > 1 ? (
        <div className="mt-3 hidden justify-end gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous metrics"
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm transition hover:bg-white hover:text-slate-900"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next metrics"
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm transition hover:bg-white hover:text-slate-900"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Section({ title, emptyMessage, children, hasItems }) {
  return (
    <Panel>
      <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
      {hasItems ? children : <p className="text-sm text-slate-500">{emptyMessage}</p>}
    </Panel>
  );
}

function QuickLinks({ items }) {
  return (
    <Panel className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <h2 className="text-lg font-bold text-slate-900">Quick links</h2>
      <div className="grid w-full gap-2 sm:grid-cols-2 xl:flex xl:w-auto xl:flex-nowrap xl:items-center">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-teal-700 transition hover:bg-slate-50 hover:text-teal-800"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </Panel>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [report, setReport] = useState(null);

  useEffect(() => {
    reportApi.dashboard().then((res) => setReport(res.report));
  }, []);

  if (!report) return <LoadingSpinner />;

  const isAdmin = user?.role === ROLES.ADMIN;
  const isClinician = user?.role === ROLES.CLINICIAN;
  const isReceptionist = user?.role === ROLES.RECEPTIONIST;

  const adminCards = [
    { key: "doctors", label: "Total doctors", value: report.cards.totalDoctors, icon: Stethoscope },
    { key: "patients", label: "Total patients", value: report.cards.totalPatients, icon: Users },
    {
      key: "active-diagnoses",
      label: "Active diagnoses",
      value: report.cards.activeDiagnoses,
      icon: ClipboardList,
    },
    {
      key: "today-appointments",
      label: "Today appointments",
      value: report.cards.todaysAppointments,
      icon: CalendarDays,
    },
    {
      key: "pending-registrations",
      label: "Pending registrations",
      value: report.cards.pendingRegistrations,
      icon: Activity,
    },
    { key: "users", label: "Total users", value: report.cards.totalUsers, icon: UserCheck },
  ];

  const clinicianCards = [
    { key: "my-patients", label: "My patients", value: report.cards.myPatients, icon: Users },
    {
      key: "today-appointments",
      label: "Today appointments",
      value: report.cards.todaysAppointments,
      icon: CalendarDays,
    },
    {
      key: "active-diagnoses",
      label: "Active diagnoses",
      value: report.cards.activeDiagnoses,
      icon: ClipboardList,
    },
    {
      key: "critical-diagnoses",
      label: "Severe/Critical diagnoses",
      value: report.cards.severeCriticalDiagnoses,
      icon: ShieldCheck,
    },
    {
      key: "pending-referrals",
      label: "Pending referrals",
      value: report.cards.pendingReferrals,
      icon: FileText,
    },
    {
      key: "recent-updates",
      label: "Recently updated patients",
      value: report.cards.recentPatientUpdates,
      icon: UserCheck,
    },
  ];

  const receptionistCards = [
    {
      key: "today-appointments",
      label: "Today appointments",
      value: report.cards.todaysAppointments,
      icon: CalendarDays,
    },
    {
      key: "pending-registrations",
      label: "Pending registrations",
      value: report.cards.pendingRegistrations,
      icon: Activity,
    },
    {
      key: "new-patients",
      label: "New patients today",
      value: report.cards.newPatientsToday,
      icon: UserPlus,
    },
    {
      key: "available-doctors",
      label: "Available doctors",
      value: report.cards.availableDoctors,
      icon: Stethoscope,
    },
    {
      key: "cancelled",
      label: "Cancelled appointments",
      value: report.cards.cancelledAppointments,
      icon: CalendarDays,
    },
  ];

  return (
    <>
      <PageHeader title="Dashboard" description="Role-based overview for today's work." />

      {isAdmin ? (
        <>
          <MetricsSlider cards={adminCards} />

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Section
              title="Recent audit activity"
              emptyMessage="No audit activity yet."
              hasItems={report.sections.recentAudit?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.recentAudit.map((log) => (
                  <div
                    key={log._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">{log.description}</p>
                    <p className="text-xs text-slate-500">
                      {log.user?.fullName || "Unknown"} · {formatDate(log.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Pending patient registrations"
              emptyMessage="No pending registrations"
              hasItems={report.sections.pendingRegistrations?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.pendingRegistrations.map((patient) => (
                  <div
                    key={patient._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">
                      {patient.firstName} {patient.lastName}
                    </p>
                    <p className="text-xs text-slate-500">{formatDate(patient.createdAt)}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className="mt-4">
            <QuickLinks
              items={[
                { to: "/doctors", label: "Manage Doctors" },
                { to: "/patients", label: "Manage Patients" },
                { to: "/admin/users", label: "Users" },
                { to: "/admin/audit-logs", label: "Audit Logs" },
              ]}
            />
          </div>
        </>
      ) : null}

      {isClinician ? (
        <>
          <MetricsSlider cards={clinicianCards} />

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Section
              title="Today's appointments"
              emptyMessage="No appointments today"
              hasItems={report.sections.todaysAppointments?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.todaysAppointments.map((appointment) => (
                  <div
                    key={appointment._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">
                      {appointment.patient?.firstName} {appointment.patient?.lastName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatDate(appointment.appointmentDate, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Patients needing clinical review"
              emptyMessage="No recent patient updates"
              hasItems={report.sections.patientsNeedingReview?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.patientsNeedingReview.map((patient) => (
                  <div
                    key={patient._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">
                      {patient.firstName} {patient.lastName}
                    </p>
                    <p className="text-xs text-slate-500">{formatDate(patient.updatedAt)}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Recent diagnosis updates"
              emptyMessage="No diagnosis updates"
              hasItems={report.sections.recentDiagnosisUpdates?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.recentDiagnosisUpdates.map((diag) => (
                  <div
                    key={diag._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">{diag.title}</p>
                    <p className="text-xs text-slate-500">
                      {diag.severity} · {diag.status}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className="mt-4">
            <QuickLinks
              items={[
                { to: "/patients", label: "Search Patient" },
                { to: "/diagnoses/new", label: "Add Diagnosis" },
                { to: "/referrals/new", label: "Create Referral" },
                { to: "/patients", label: "View Reports" },
              ]}
            />
          </div>
        </>
      ) : null}

      {isReceptionist ? (
        <>
          <MetricsSlider cards={receptionistCards} />

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Section
              title="Today's appointment list"
              emptyMessage="No appointments today"
              hasItems={report.sections.todaysAppointments?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.todaysAppointments.map((appointment) => (
                  <div
                    key={appointment._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">
                      {appointment.patient?.firstName} {appointment.patient?.lastName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatDate(appointment.appointmentDate, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Pending patient registrations"
              emptyMessage="No pending registrations"
              hasItems={report.sections.pendingRegistrations?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.pendingRegistrations.map((patient) => (
                  <div
                    key={patient._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">
                      {patient.firstName} {patient.lastName}
                    </p>
                    <p className="text-xs text-slate-500">{patient.phone}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Doctor schedules"
              emptyMessage="No doctor schedules available"
              hasItems={report.sections.doctorSchedules?.length > 0}
            >
              <div className="space-y-2">
                {report.sections.doctorSchedules.map((doctor) => (
                  <div
                    key={doctor._id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <p className="font-semibold text-slate-800">{doctor.fullName}</p>
                    <p className="text-xs text-slate-500">
                      {doctor.status.replaceAll("_", " ")} · {doctor.schedule?.length || 0} slots
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className="mt-4">
            <QuickLinks
              items={[
                { to: "/patients", label: "Register Patient" },
                { to: "/appointments", label: "Create Appointment" },
                { to: "/doctors", label: "View Doctors" },
              ]}
            />
          </div>
        </>
      ) : null}
    </>
  );
}
