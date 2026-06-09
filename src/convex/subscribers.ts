import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin } from "./auth";
import { adminRecipients, sendEmail } from "./emails";

const subscriberView = (subscriber: {
  _id: string;
  _creationTime: number;
  email: string;
}) => ({
  ...subscriber,
  id: subscriber._id,
  createdAt: subscriber._creationTime,
});

export const create = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const existing = await ctx.db
      .query("subscribers")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();

    if (existing) {
      return existing._id;
    }

    const id = await ctx.db.insert("subscribers", { email });

    await sendEmail(ctx, {
      to: adminRecipients(),
      subject: "New Happy Paws subscriber",
      html: `
        <h2>New subscriber</h2>
        <p>${email} subscribed to Happy Paws updates.</p>
      `,
    });

    await sendEmail(ctx, {
      to: email,
      subject: "Welcome to Happy Paws",
      html: `
        <h2>Welcome to Happy Paws</h2>
        <p>Thanks for subscribing. We will keep you updated about adoptable pets and adoption news.</p>
      `,
    });

    return id;
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const subscribers = await ctx.db
      .query("subscribers")
      .order("desc")
      .collect();
    return subscribers.map(subscriberView);
  },
});

export const remove = mutation({
  args: {
    id: v.id("subscribers"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    await ctx.db.delete(args.id);
    return true;
  },
});
