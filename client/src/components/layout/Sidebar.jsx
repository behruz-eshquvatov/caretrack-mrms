import {
  Activity,
  CalendarDays,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  UserCog,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import careTrackLogo from "../../../assets/logo.png";
import ConfirmDialog from "../ui/ConfirmDialog.jsx";
import { reportApi } from "../../api/reportApi.js";
import { useAuth } from "../../hooks/useAuth.js";
import { ROLES } from "../../utils/roles.js";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/doctors", label: "Doctors", icon: Stethoscope },
  { to: "/patients", label: "Patients", icon: Users },
  {
    to: "/diagnoses",
    label: "Diagnoses",
    icon: ClipboardList,
    roles: [ROLES.ADMIN, ROLES.CLINICIAN],
  },
  { to: "/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/referrals", label: "Referrals", icon: FileText, roles: [ROLES.ADMIN, ROLES.CLINICIAN] },
  { to: "/admin/users", label: "Users", icon: UserCog, roles: [ROLES.ADMIN] },
  { to: "/admin/audit-logs", label: "Audit Logs", icon: Activity, roles: [ROLES.ADMIN] },
];

export default function Sidebar() {
  const { can, logout, user } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [badgeCounts, setBadgeCounts] = useState({
    patients: 0,
    referrals: 0,
    appointments: 0,
  });
  const visibleLinks = links.filter((link) => !link.roles || can(...link.roles));

  useEffect(() => {
    reportApi
      .dashboard()
      .then((res) => {
        const cards = res.report?.cards || {};
        if (user?.role === ROLES.ADMIN) {
          setBadgeCounts({
            patients: cards.pendingRegistrations || 0,
            referrals: cards.pendingReferrals || 0,
            appointments: cards.todaysAppointments || 0,
          });
          return;
        }
        if (user?.role === ROLES.CLINICIAN) {
          setBadgeCounts({
            patients: cards.recentPatientUpdates || 0,
            referrals: cards.pendingReferrals || 0,
            appointments: cards.todaysAppointments || 0,
          });
          return;
        }
        setBadgeCounts({
          patients: cards.pendingRegistrations || 0,
          referrals: 0,
          appointments: cards.todaysAppointments || 0,
        });
      })
      .catch(() => {
        setBadgeCounts({ patients: 0, referrals: 0, appointments: 0 });
      });
  }, [user?.role]);

  const linkBadges = useMemo(
    () => ({
      "/patients": badgeCounts.patients,
      "/referrals": badgeCounts.referrals,
      "/appointments": badgeCounts.appointments,
    }),
    [badgeCounts],
  );

  const formatBadge = (count) => (count > 99 ? "99+" : String(count));

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      setLoggingOut(false);
      setShowLogoutConfirm(false);
    }
  };

  return (
    <>
      <aside className="group fixed inset-y-0 left-0 z-30 hidden w-20 flex-col overflow-hidden bg-white/88 px-3 py-5 shadow-2xl shadow-teal-950/0 backdrop-blur-xl transition-[width,box-shadow] duration-300 ease-in-out hover:w-72 hover:shadow-teal-950/12 md:flex">
        <div className="mb-8 flex h-12 items-center gap-3 px-1.5">
          <img alt="CareTrack" className="size-11 shrink-0 object-cover" src={careTrackLogo} />
          <div className="min-w-0 overflow-hidden opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
            <p className="truncate text-xl font-bold text-slate-900">CareTrack</p>
            <p className="truncate text-xs uppercase tracking-[0.25em] text-teal-700/70">MRMS</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1" aria-label="Primary navigation">
          {visibleLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              title={label}
              className={({ isActive }) =>
                `flex size-12 cursor-pointer items-center gap-3 overflow-hidden rounded-lg px-2 text-sm font-semibold transition-[width,background-color,color,box-shadow] duration-300 ease-in-out group-hover:w-full ${
                  isActive
                    ? "bg-teal-100 text-teal-950 shadow-sm shadow-teal-950/10"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              <span className="relative grid size-8 shrink-0 place-items-center">
                <Icon size={20} />
                {linkBadges[to] > 0 ? (
                  <span className="pointer-events-none absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold leading-none text-white opacity-100 transition-opacity duration-300 ease-in-out group-hover:opacity-0">
                    {formatBadge(linkBadges[to])}
                  </span>
                ) : null}
              </span>
              <span className="min-w-0 truncate whitespace-nowrap opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                {label}
              </span>
              {linkBadges[to] > 0 ? (
                <span className="ml-auto rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold leading-none text-white opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                  {formatBadge(linkBadges[to])}
                </span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <div className="mt-5 space-y-1 overflow-hidden border-t border-slate-200 pt-4">
          <div className="flex h-12 w-12 items-center gap-3 overflow-hidden rounded-lg px-2 transition-[width] duration-300 ease-in-out group-hover:w-full">
            <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-teal-100 text-sm font-bold text-teal-800">
              {user?.fullName?.charAt(0) || "U"}
            </div>
            <div className="min-w-0 overflow-hidden opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
              <p className="truncate text-sm font-semibold text-slate-900">
                {user?.fullName || "User"}
              </p>
              <p className="truncate text-xs text-slate-500">{user?.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            title="Log out"
            className="flex h-12 w-12 cursor-pointer items-center gap-3 overflow-hidden rounded-lg px-2 text-sm font-semibold text-red-700 transition-[width,background-color,color] duration-300 ease-in-out hover:bg-red-50 group-hover:w-full"
          >
            <span className="grid size-8 shrink-0 place-items-center">
              <LogOut size={19} />
            </span>
            <span className="whitespace-nowrap opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
              Log out
            </span>
          </button>
        </div>
      </aside>

      <nav
        className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-slate-200 bg-white/95 px-2 py-2 shadow-xl shadow-slate-900/12 backdrop-blur-xl md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center gap-1 overflow-x-auto overscroll-x-contain">
          {visibleLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              title={label}
              className={({ isActive }) =>
                `relative grid min-w-14 place-items-center gap-1 rounded-lg px-2 py-2 text-[10px] font-bold transition-colors ${
                  isActive
                    ? "bg-teal-100 text-teal-950"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              <span className="relative grid size-6 place-items-center">
                <Icon size={19} />
                {linkBadges[to] > 0 ? (
                  <span className="pointer-events-none absolute -right-2 -top-2 grid min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold leading-5 text-white">
                    {formatBadge(linkBadges[to])}
                  </span>
                ) : null}
              </span>
              <span className="max-w-14 truncate">{label}</span>
            </NavLink>
          ))}
          <div
            title={user?.fullName || "User"}
            className="grid min-w-12 place-items-center rounded-lg px-2 py-2"
          >
            <div className="grid size-8 place-items-center rounded-lg bg-teal-100 text-sm font-bold text-teal-800">
              {user?.fullName?.charAt(0) || "U"}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            title="Log out"
            className="grid min-w-12 place-items-center rounded-lg px-2 py-2 text-red-700 transition-colors hover:bg-red-50"
          >
            <LogOut size={19} />
          </button>
        </div>
      </nav>

      <ConfirmDialog
        open={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleLogout}
        title="Leave profile?"
        message="Are you sure you want to leave your profile? You will be logged out of CareTrack."
        confirmText="Leave profile"
        loading={loggingOut}
      />
    </>
  );
}
