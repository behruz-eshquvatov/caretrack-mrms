export const ROLES = Object.freeze({
  ADMIN: "ADMIN",
  CLINICIAN: "CLINICIAN",
  RECEPTIONIST: "RECEPTIONIST",
});

export const ACTIONS = Object.freeze({
  CREATE: "CREATE",
  READ: "READ",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
});

export const can = (user, ...roles) => !!user && roles.includes(user.role);
