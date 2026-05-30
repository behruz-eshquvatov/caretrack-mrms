import { api } from "./http.js";

export const appointmentApi = {
  list: (params) => api.get("/appointments", { params }).then((res) => res.data),
  get: (id) => api.get(`/appointments/${id}`).then((res) => res.data),
  create: (payload) => api.post("/appointments", payload).then((res) => res.data),
  update: (id, payload) => api.patch(`/appointments/${id}`, payload).then((res) => res.data),
  updateStatus: (id, payload) =>
    api.patch(`/appointments/${id}/status`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/appointments/${id}`).then((res) => res.data),
};
