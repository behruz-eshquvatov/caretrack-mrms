import { api } from "./http.js";

export const referralApi = {
  list: (params) => api.get("/referrals", { params }).then((res) => res.data),
  get: (id) => api.get(`/referrals/${id}`).then((res) => res.data),
  create: (payload) => api.post("/referrals", payload).then((res) => res.data),
  updateStatus: (id, payload) =>
    api.patch(`/referrals/${id}/status`, payload).then((res) => res.data),
};
