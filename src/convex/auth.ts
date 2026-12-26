import { query } from "./_generated/server";

const normalizeRole = (role: unknown) =>
  typeof role === "string" ? role.trim().toLowerCase() : undefined;

const getRole = (identity: any) =>
  identity?.role ??
  identity?.publicMetadata?.role ??
  identity?.public_metadata?.role ??
  identity?.metadata?.role ??
  identity?.unsafeMetadata?.role ??
  identity?.unsafe_metadata?.role;

const getEmail = (identity: any) =>
  identity?.email ??
  identity?.emailAddress ??
  identity?.email_address ??
  identity?.preferredUsername;

const adminEmails = () =>
  (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

const isAdminIdentity = (identity: any) => {
  const email = getEmail(identity);
  const isAdminByEmail =
    typeof email === "string" && adminEmails().includes(email.toLowerCase());

  return normalizeRole(getRole(identity)) === "admin" || isAdminByEmail;
};

const isAdminSyncedUser = async (ctx: any, identity: any) => {
  const user = await ctx.db
    .query("users")
    .withIndex("by_token", (q: any) =>
      q.eq("tokenIdentifier", identity.tokenIdentifier),
    )
    .unique();

  return (
    typeof user?.email === "string" &&
    adminEmails().includes(user.email.trim().toLowerCase())
  );
};

const getAdminAccess = async (ctx: any, identity: any) =>
  isAdminIdentity(identity) || (await isAdminSyncedUser(ctx, identity));

export const requireUser = async (ctx: any) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error("Authentication required");
  }
  return identity;
};

export const requireAdmin = async (ctx: any) => {
  const identity = await requireUser(ctx);

  if (!(await getAdminAccess(ctx, identity))) {
    throw new Error("Admin access required");
  }
  return identity;
};

export const currentUserAccess = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      return {
        isAuthenticated: false,
        isAdmin: false,
      };
    }

    return {
      isAuthenticated: true,
      isAdmin: await getAdminAccess(ctx, identity),
    };
  },
});

export const debugCurrentIdentity = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      return {
        isAuthenticated: false,
        email: null,
        role: null,
        tokenIdentifierPrefix: null,
      };
    }

    return {
      isAuthenticated: true,
      email: getEmail(identity) ?? null,
      role: normalizeRole(getRole(identity)) ?? null,
      hasAdminEmailsConfigured: adminEmails().length > 0,
      isAdmin: await getAdminAccess(ctx, identity),
      tokenIdentifierPrefix: identity.tokenIdentifier.slice(0, 16),
    };
  },
});
