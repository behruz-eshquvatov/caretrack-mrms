import { api } from "./http.js";

export const doctorApi = {
  list: (params) => api.get("/doctors", { params }).then((res) => res.data),
  get: (id) => api.get(`/doctors/${id}`).then((res) => res.data),
  create: (payload) => api.post("/doctors", payload).then((res) => res.data),
  update: (id, payload) => api.patch(`/doctors/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/doctors/${id}`).then((res) => res.data),
  patients: (id) => api.get(`/doctors/${id}/patients`).then((res) => res.data),
  schedule: (id) => api.get(`/doctors/${id}/schedule`).then((res) => res.data),
};
