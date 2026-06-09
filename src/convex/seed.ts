import { v } from "convex/values";
import { internal } from "./_generated/api";
import { type Id } from "./_generated/dataModel";
import {
  action,
  internalMutation,
  internalQuery,
  type ActionCtx,
  type MutationCtx,
} from "./_generated/server";

const imageBytes = v.object({
  bytes: v.bytes(),
  contentType: v.string(),
});

const dummyPet = v.object({
  name: v.string(),
  breed: v.string(),
  sex: v.string(),
  location: v.string(),
  health: v.string(),
  age: v.string(),
  image1: imageBytes,
  image2: imageBytes,
});

const seededPet = v.object({
  name: v.string(),
  breed: v.string(),
  sex: v.string(),
  location: v.string(),
  health: v.string(),
  age: v.string(),
  image1: v.id("_storage"),
  image2: v.id("_storage"),
});

const petKey = (pet: { name: string; breed: string }) =>
  `${pet.name.trim().toLowerCase()}::${pet.breed.trim().toLowerCase()}`;

const authorizeSeed = async (seedSecret: string | undefined) => {
  const configuredSecret = process.env.SEED_SECRET;

  if (!configuredSecret) {
    throw new Error("Set SEED_SECRET in Convex env before seeding dummy pets");
  }

  if (seedSecret !== configuredSecret) {
    throw new Error("Invalid seed secret");
  }
};

const storeImage = async (
  ctx: ActionCtx,
  image: { bytes: ArrayBuffer; contentType: string },
) =>
  await ctx.storage.store(
    new Blob([image.bytes], {
      type: image.contentType,
    }),
  );

export const existingPetKeys = internalQuery({
  args: {
    pets: v.array(
      v.object({
        name: v.string(),
        breed: v.string(),
      }),
    ),
  },
  handler: async (ctx, args) => {
    const existingKeys = [];

    for (const pet of args.pets) {
      for await (const row of ctx.db
        .query("pets")
        .withIndex("by_breed", (q) => q.eq("breed", pet.breed))) {
        if (petKey(row) === petKey(pet)) {
          existingKeys.push(petKey(pet));
          break;
        }
      }
    }

    return existingKeys;
  },
});

export const insertDummyPets = internalMutation({
  args: {
    pets: v.array(seededPet),
    replace: v.optional(v.boolean()),
  },
  handler: async (ctx: MutationCtx, args) => {
    let inserted = 0;
    let skipped = 0;

    for (const pet of args.pets) {
      let existing = null;

      for await (const row of ctx.db
        .query("pets")
        .withIndex("by_breed", (q) => q.eq("breed", pet.breed))) {
        if (petKey(row) === petKey(pet)) {
          existing = row;
          break;
        }
      }

      if (existing) {
        if (!args.replace) {
          skipped += 1;
          continue;
        }

        await ctx.db.delete(existing._id);
        await ctx.storage.delete(existing.image1);
        await ctx.storage.delete(existing.image2);
      }

      await ctx.db.insert("pets", {
        name: pet.name,
        breed: pet.breed,
        sex: pet.sex,
        location: pet.location,
        health: pet.health,
        age: pet.age,
        image1: pet.image1,
        image2: pet.image2,
      });

      inserted += 1;
    }

    return { inserted, skipped };
  },
});

export const addDummyPets = action({
  args: {
    pets: v.array(dummyPet),
    replace: v.optional(v.boolean()),
    seedSecret: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await authorizeSeed(args.seedSecret);

    const existingKeys: string[] = args.replace
      ? []
      : await ctx.runQuery(internal.seed.existingPetKeys, {
          pets: args.pets.map(({ name, breed }) => ({ name, breed })),
        });

    const petsToInsert = args.pets.filter(
      (pet) => args.replace || !existingKeys.includes(petKey(pet)),
    );

    const seededPets = [];

    for (const pet of petsToInsert) {
      const image1 = (await storeImage(ctx, pet.image1)) as Id<"_storage">;
      const image2 = (await storeImage(ctx, pet.image2)) as Id<"_storage">;

      seededPets.push({
        name: pet.name,
        breed: pet.breed,
        sex: pet.sex,
        location: pet.location,
        health: pet.health,
        age: pet.age,
        image1,
        image2,
      });
    }

    const result: { inserted: number; skipped: number } = await ctx.runMutation(
      internal.seed.insertDummyPets,
      {
        pets: seededPets,
        replace: args.replace,
      },
    );

    return {
      inserted: result.inserted,
      skipped: result.skipped + args.pets.length - petsToInsert.length,
    };
  },
});
