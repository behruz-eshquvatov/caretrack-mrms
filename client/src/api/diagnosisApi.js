import { api } from "./http.js";

export const diagnosisApi = {
  list: (params) => api.get("/diagnoses", { params }).then((res) => res.data),
  get: (id) => api.get(`/diagnoses/${id}`).then((res) => res.data),
  create: (payload) => api.post("/diagnoses", payload).then((res) => res.data),
  update: (id, payload) => api.patch(`/diagnoses/${id}`, payload).then((res) => res.data),
  updateStatus: (id, payload) =>
    api.patch(`/diagnoses/${id}/status`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/diagnoses/${id}`).then((res) => res.data),
  icdSearch: (q) => api.get("/icd/search", { params: { q } }).then((res) => res.data),
  icdValidate: (code) => api.get(`/icd/validate/${code}`).then((res) => res.data),
};
