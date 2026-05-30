import { api } from "./http.js";

export const reportApi = {
  dashboard: () => api.get("/reports/dashboard").then((res) => res.data),
  patient: (id) => api.get(`/reports/patients/${id}`).then((res) => res.data),
  diagnoses: (params) => api.get("/reports/diagnoses", { params }).then((res) => res.data),
  workload: (id) => api.get(`/reports/doctors/${id}/workload`).then((res) => res.data),
};
