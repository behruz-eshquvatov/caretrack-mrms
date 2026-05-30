import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/common/ProtectedRoute.jsx";
import RoleGuard from "../components/common/RoleGuard.jsx";
import AppLayout from "../components/layout/AppLayout.jsx";
import ForgotPassword from "../pages/auth/ForgotPassword.jsx";
import Login from "../pages/auth/Login.jsx";
import SignUp from "../pages/auth/SignUp.jsx";
import Dashboard from "../pages/dashboard/Dashboard.jsx";
import DoctorForm from "../pages/doctors/DoctorForm.jsx";
import DoctorProfile from "../pages/doctors/DoctorProfile.jsx";
import DoctorsList from "../pages/doctors/DoctorsList.jsx";
import PatientForm from "../pages/patients/PatientForm.jsx";
import PatientProfile from "../pages/patients/PatientProfile.jsx";
import PatientBasicProfile from "../pages/patients/PatientBasicProfile.jsx";
import PatientsList from "../pages/patients/PatientsList.jsx";
import DiagnosisForm from "../pages/diagnoses/DiagnosisForm.jsx";
import DiagnosesList from "../pages/diagnoses/DiagnosesList.jsx";
import AppointmentForm from "../pages/appointments/AppointmentForm.jsx";
import AppointmentsList from "../pages/appointments/AppointmentsList.jsx";
import ReferralForm from "../pages/referrals/ReferralForm.jsx";
import ReferralsList from "../pages/referrals/ReferralsList.jsx";
import PatientReport from "../pages/reports/PatientReport.jsx";
import UsersList from "../pages/users/UsersList.jsx";
import AuditLogs from "../pages/audit/AuditLogs.jsx";
import NotFound from "../pages/NotFound.jsx";
import { ROLES } from "../utils/roles.js";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Dashboard />} />
          <Route path="/doctors" element={<DoctorsList />} />
          <Route path="/doctors/:id" element={<DoctorProfile />} />
          <Route path="/doctors/:id/schedule" element={<DoctorProfile />} />
          <Route element={<RoleGuard roles={[ROLES.ADMIN]} />}>
            <Route path="/doctors/new" element={<DoctorForm />} />
            <Route path="/doctors/:id/edit" element={<DoctorForm />} />
          </Route>
          <Route path="/patients" element={<PatientsList />} />
          <Route element={<RoleGuard roles={[ROLES.ADMIN, ROLES.RECEPTIONIST]} />}>
            <Route path="/patients/new" element={<PatientForm />} />
            <Route path="/patients/:id/basic" element={<PatientBasicProfile />} />
          </Route>
          <Route element={<RoleGuard roles={[ROLES.ADMIN, ROLES.CLINICIAN]} />}>
            <Route path="/patients/:id" element={<PatientProfile />} />
            <Route path="/patients/:id/edit" element={<PatientForm />} />
            <Route path="/patients/:id/edit-clinical" element={<PatientForm />} />
            <Route path="/patients/:id/diagnoses/new" element={<DiagnosisForm />} />
            <Route path="/diagnoses" element={<DiagnosesList />} />
            <Route path="/diagnoses/new" element={<DiagnosisForm />} />
            <Route path="/diagnoses/:id/edit" element={<DiagnosisForm />} />
            <Route path="/referrals" element={<ReferralsList />} />
            <Route path="/referrals/new" element={<ReferralForm />} />
            <Route path="/reports/patients/:id" element={<PatientReport />} />
          </Route>
          <Route path="/appointments" element={<AppointmentsList />} />
          <Route element={<RoleGuard roles={[ROLES.ADMIN, ROLES.RECEPTIONIST]} />}>
            <Route path="/appointments/new" element={<AppointmentForm />} />
          </Route>
          <Route element={<RoleGuard roles={[ROLES.ADMIN]} />}>
            <Route path="/admin/users" element={<UsersList />} />
            <Route path="/admin/audit-logs" element={<AuditLogs />} />
            <Route path="/admin/settings" element={<Dashboard />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
