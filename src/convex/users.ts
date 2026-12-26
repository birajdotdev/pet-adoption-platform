import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin, requireUser } from "./auth";

const userView = (user: {
  _id: string;
  _creationTime: number;
  clerkUserId: string;
  name?: string;
  email?: string;
  imageUrl?: string;
  lastSeenAt: number;
}) => ({
  id: user._id,
  createdAt: user._creationTime,
  clerkUserId: user.clerkUserId,
  name: user.name ?? "Unknown user",
  email: user.email ?? "",
  imageUrl: user.imageUrl ?? "",
  lastSeenAt: user.lastSeenAt,
});

export const syncCurrentUser = mutation({
  args: {
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await requireUser(ctx);
    const existing = await ctx.db
      .query("users")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier),
      )
      .unique();

    const user = {
      tokenIdentifier: identity.tokenIdentifier,
      clerkUserId: identity.subject,
      name: identity.name ?? args.name,
      email: identity.email ?? args.email,
      imageUrl: identity.pictureUrl ?? args.imageUrl,
      lastSeenAt: Date.now(),
    };

    if (existing) {
      await ctx.db.patch(existing._id, user);
      return existing._id;
    }

    return await ctx.db.insert("users", user);
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const users = await ctx.db.query("users").order("desc").collect();
    return users.map(userView);
  },
});
