const envAdminEmails = (import.meta.env.VITE_ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const isAdminRole = (role: unknown) =>
  typeof role === "string" && role.trim().toLowerCase() === "admin";

export const isAdminEmail = (email: unknown) =>
  typeof email === "string" &&
  envAdminEmails.includes(email.trim().toLowerCase());
