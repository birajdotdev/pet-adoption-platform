import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(),
    clerkUserId: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    lastSeenAt: v.number(),
  })
    .index("by_token", ["tokenIdentifier"])
    .index("by_email", ["email"]),
  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    message: v.string(),
  }).index("by_email", ["email"]),
  subscribers: defineTable({
    email: v.string(),
  }).index("by_email", ["email"]),
  visitBookings: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    visitDate: v.string(),
    visitTime: v.string(),
    visitPurpose: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected"),
    ),
  }).index("by_status", ["status"]),
  petEnquiries: defineTable({
    petOfInterest: v.string(),
    name: v.string(),
    email: v.string(),
    message: v.string(),
    submittedAt: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected"),
    ),
  })
    .index("by_pet", ["petOfInterest"])
    .index("by_status", ["status"]),
  pets: defineTable({
    name: v.string(),
    breed: v.string(),
    sex: v.string(),
    location: v.string(),
    health: v.string(),
    age: v.string(),
    image1: v.id("_storage"),
    image2: v.id("_storage"),
  })
    .index("by_location", ["location"])
    .index("by_breed", ["breed"])
    .index("by_sex", ["sex"])
    .index("by_age", ["age"]),
  donatedPets: defineTable({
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
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected"),
    ),
  })
    .index("by_donor_email", ["donorEmail"])
    .index("by_status", ["status"]),
});
