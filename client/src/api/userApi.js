import { api } from "./http.js";

export const userApi = {
  list: (params) => api.get("/users", { params }).then((res) => res.data),
  get: (id) => api.get(`/users/${id}`).then((res) => res.data),
  create: (payload) => api.post("/users", payload).then((res) => res.data),
  update: (id, payload) => api.patch(`/users/${id}`, payload).then((res) => res.data),
  resetPassword: (id, payload) =>
    api.patch(`/users/${id}/password`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/users/${id}`).then((res) => res.data),
};
