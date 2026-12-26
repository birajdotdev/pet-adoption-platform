import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin, requireUser } from "./auth";
import { sendEmail } from "./emails";

const statusValidator = v.union(
  v.literal("pending"),
  v.literal("approved"),
  v.literal("rejected"),
);

const visitView = (visit: {
  _id: string;
  _creationTime: number;
  name: string;
  email: string;
  phone: string;
  visitDate: string;
  visitTime: string;
  visitPurpose: string;
  status: "pending" | "approved" | "rejected";
}) => ({
  ...visit,
  id: visit._id,
  createdAt: visit._creationTime,
});

export const create = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    visitDate: v.string(),
    visitTime: v.string(),
    visitPurpose: v.string(),
  },
  handler: async (ctx, args) => {
    await requireUser(ctx);
    return await ctx.db.insert("visitBookings", {
      ...args,
      status: "pending",
    });
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const visits = await ctx.db.query("visitBookings").order("desc").collect();
    return visits.map(visitView);
  },
});

export const get = query({
  args: {
    id: v.id("visitBookings"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const visit = await ctx.db.get(args.id);
    return visit ? visitView(visit) : null;
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("visitBookings"),
    status: statusValidator,
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const visit = await ctx.db.get(args.id);
    await ctx.db.patch(args.id, { status: args.status });

    if (visit && args.status !== "pending") {
      await sendEmail(ctx, {
        to: visit.email,
        subject: `Your Happy Paws visit request was ${args.status}`,
        html: `
          <h2>Visit request ${args.status}</h2>
          <p>Hi ${visit.name},</p>
          <p>Your visit request for ${visit.visitDate} at ${visit.visitTime} has been ${args.status}.</p>
        `,
      });
    }

    return true;
  },
});

export const remove = mutation({
  args: {
    id: v.id("visitBookings"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    await ctx.db.delete(args.id);
    return true;
  },
});
