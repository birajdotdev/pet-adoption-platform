import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin } from "./auth";
import { adminRecipients, sendEmail } from "./emails";

const contactView = (contact: {
  _id: string;
  _creationTime: number;
  name: string;
  email: string;
  message: string;
}) => ({
  ...contact,
  id: contact._id,
  createdAt: contact._creationTime,
});

export const create = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("contacts", args);

    await sendEmail(ctx, {
      to: adminRecipients(),
      subject: `New contact message from ${args.name}`,
      html: `
        <h2>New contact message</h2>
        <p><strong>Name:</strong> ${args.name}</p>
        <p><strong>Email:</strong> ${args.email}</p>
        <p><strong>Message:</strong></p>
        <p>${args.message}</p>
      `,
    });

    return id;
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const contacts = await ctx.db.query("contacts").order("desc").collect();
    return contacts.map(contactView);
  },
});

export const get = query({
  args: {
    id: v.id("contacts"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const contact = await ctx.db.get(args.id);
    return contact ? contactView(contact) : null;
  },
});

export const remove = mutation({
  args: {
    id: v.id("contacts"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    await ctx.db.delete(args.id);
    return true;
  },
});
