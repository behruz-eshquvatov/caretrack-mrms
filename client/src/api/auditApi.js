import { api } from "./http.js";

export const auditApi = {
  list: (params) => api.get("/audit-logs", { params }).then((res) => res.data),
  get: (id) => api.get(`/audit-logs/${id}`).then((res) => res.data),
};
