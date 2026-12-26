import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";
import { requireAdmin, requireUser } from "./auth";
import { sendEmail } from "./emails";

const donationView = async (ctx: any, donation: Doc<"donatedPets">) => ({
  id: donation._id,
  createdAt: donation._creationTime,
  name: donation.name,
  breed: donation.breed,
  sex: donation.sex,
  location: donation.location,
  health: donation.health,
  age: donation.age,
  image1: donation.image1,
  image2: donation.image2,
  image1Url: (await ctx.storage.getUrl(donation.image1)) ?? "",
  image2Url: (await ctx.storage.getUrl(donation.image2)) ?? "",
  donorName: donation.donorName,
  donorEmail: donation.donorEmail,
  status: donation.status,
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireUser(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    breed: v.string(),
    sex: v.string(),
    location: v.string(),
    health: v.string(),
    age: v.string(),
    image1: v.id("_storage"),
    image2: v.id("_storage"),
    donorName: v.string(),
    donorEmail: v.string(),
  },
  handler: async (ctx, args) => {
    await requireUser(ctx);
    return await ctx.db.insert("donatedPets", {
      ...args,
      status: "pending",
    });
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const donatedPets = await ctx.db
      .query("donatedPets")
      .order("desc")
      .collect();
    return await Promise.all(
      donatedPets.map((donation) => donationView(ctx, donation)),
    );
  },
});

export const get = query({
  args: { id: v.id("donatedPets") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const donation = await ctx.db.get(args.id);
    if (!donation) return null;
    return await donationView(ctx, donation);
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("donatedPets"),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected"),
    ),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const donation = await ctx.db.get(args.id);
    await ctx.db.patch(args.id, { status: args.status });

    if (donation && args.status !== "pending") {
      await sendEmail(ctx, {
        to: donation.donorEmail,
        subject: `Your donation of ${donation.name} was ${args.status}`,
        html: `
          <h2>Donation ${args.status}</h2>
          <p>Hi ${donation.donorName},</p>
          <p>Your donation of ${donation.name} has been ${args.status}.</p>
        `,
      });
    }
  },
});

export const remove = mutation({
  args: { id: v.id("donatedPets") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const donation = await ctx.db.get(args.id);
    if (!donation) return;

    await Promise.all([
      ctx.storage.delete(donation.image1),
      ctx.storage.delete(donation.image2),
    ]);
    await ctx.db.delete(args.id);
  },
});
