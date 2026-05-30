import { api } from "./http.js";

export const patientApi = {
  list: (params) => api.get("/patients", { params }).then((res) => res.data),
  get: (id) => api.get(`/patients/${id}`).then((res) => res.data),
  getBasic: (id) => api.get(`/patients/${id}/basic`).then((res) => res.data),
  create: (payload) => api.post("/patients", payload).then((res) => res.data),
  update: (id, payload) => api.patch(`/patients/${id}`, payload).then((res) => res.data),
  updateContact: (id, payload) =>
    api.patch(`/patients/${id}/contact`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/patients/${id}`).then((res) => res.data),
  diagnoses: (id) => api.get(`/patients/${id}/diagnoses`).then((res) => res.data),
  report: (id) => api.get(`/patients/${id}/report`).then((res) => res.data),
  pending: () => api.get("/registrations/pending").then((res) => res.data),
  approve: (id) => api.patch(`/registrations/${id}/approve`).then((res) => res.data),
  reject: (id) => api.patch(`/registrations/${id}/reject`).then((res) => res.data),
};
