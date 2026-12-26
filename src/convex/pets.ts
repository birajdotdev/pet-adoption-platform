import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin } from "./auth";

const petFields = {
  name: v.string(),
  breed: v.string(),
  sex: v.string(),
  location: v.string(),
  health: v.string(),
  age: v.string(),
  image1: v.id("_storage"),
  image2: v.id("_storage"),
};

const petView = async (
  ctx: any,
  pet: {
    _id: string;
    _creationTime: number;
    name: string;
    breed: string;
    sex: string;
    location: string;
    health: string;
    age: string;
    image1: string;
    image2: string;
  },
) => ({
  ...pet,
  id: pet._id,
  createdAt: pet._creationTime,
  image1Url: await ctx.storage.getUrl(pet.image1),
  image2Url: await ctx.storage.getUrl(pet.image2),
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

export const create = mutation({
  args: petFields,
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    return await ctx.db.insert("pets", args);
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    const pets = await ctx.db.query("pets").order("desc").collect();
    return await Promise.all(pets.map((pet) => petView(ctx, pet)));
  },
});

export const featured = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const pets = await ctx.db
      .query("pets")
      .order("desc")
      .take(args.limit ?? 3);
    return await Promise.all(pets.map((pet) => petView(ctx, pet)));
  },
});

export const get = query({
  args: {
    id: v.id("pets"),
  },
  handler: async (ctx, args) => {
    const pet = await ctx.db.get(args.id);
    return pet ? await petView(ctx, pet) : null;
  },
});

export const search = query({
  args: {
    location: v.optional(v.string()),
    breed: v.optional(v.string()),
    age: v.optional(v.string()),
    sex: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const pets = await ctx.db.query("pets").order("desc").collect();
    const filteredPets = pets.filter((pet) => {
      return (
        (!args.location || pet.location === args.location) &&
        (!args.breed || pet.breed === args.breed) &&
        (!args.age || pet.age === args.age) &&
        (!args.sex || pet.sex === args.sex)
      );
    });

    return await Promise.all(filteredPets.map((pet) => petView(ctx, pet)));
  },
});

export const update = mutation({
  args: {
    id: v.id("pets"),
    ...petFields,
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const existing = await ctx.db.get(args.id);
    if (!existing) {
      throw new Error("Pet not found");
    }

    await ctx.db.patch(args.id, {
      name: args.name,
      breed: args.breed,
      sex: args.sex,
      location: args.location,
      health: args.health,
      age: args.age,
      image1: args.image1,
      image2: args.image2,
    });

    if (existing.image1 !== args.image1) {
      await ctx.storage.delete(existing.image1);
    }
    if (existing.image2 !== args.image2) {
      await ctx.storage.delete(existing.image2);
    }

    return true;
  },
});

export const remove = mutation({
  args: {
    id: v.id("pets"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const pet = await ctx.db.get(args.id);
    if (!pet) {
      return true;
    }

    await ctx.db.delete(args.id);
    await ctx.storage.delete(pet.image1);
    await ctx.storage.delete(pet.image2);
    return true;
  },
});
