import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin, requireUser } from "./auth";
import { sendEmail } from "./emails";

const statusValidator = v.union(
  v.literal("pending"),
  v.literal("approved"),
  v.literal("rejected"),
);

const enquiryView = (enquiry: {
  _id: string;
  _creationTime: number;
  petOfInterest: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
}) => ({
  ...enquiry,
  id: enquiry._id,
  createdAt: enquiry._creationTime,
});

export const create = mutation({
  args: {
    petOfInterest: v.string(),
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    await requireUser(ctx);
    return await ctx.db.insert("petEnquiries", {
      ...args,
      status: "pending",
      submittedAt: new Date().toISOString().split("T")[0],
    });
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const enquiries = await ctx.db
      .query("petEnquiries")
      .order("desc")
      .collect();
    return enquiries.map(enquiryView);
  },
});

export const get = query({
  args: {
    id: v.id("petEnquiries"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const enquiry = await ctx.db.get(args.id);
    return enquiry ? enquiryView(enquiry) : null;
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("petEnquiries"),
    status: statusValidator,
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const enquiry = await ctx.db.get(args.id);
    await ctx.db.patch(args.id, { status: args.status });

    if (enquiry && args.status !== "pending") {
      await sendEmail(ctx, {
        to: enquiry.email,
        subject: `Your Happy Paws adoption enquiry was ${args.status}`,
        html: `
          <h2>Adoption enquiry ${args.status}</h2>
          <p>Hi ${enquiry.name},</p>
          <p>Your enquiry for pet ID ${enquiry.petOfInterest} has been ${args.status}.</p>
        `,
      });
    }

    return true;
  },
});

export const remove = mutation({
  args: {
    id: v.id("petEnquiries"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    await ctx.db.delete(args.id);
    return true;
  },
});
