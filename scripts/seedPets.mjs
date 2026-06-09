import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../src/convex/_generated/api.js";

const envFiles = [".env.local", ".env"];

for (const file of envFiles) {
  try {
    const contents = readFileSync(resolve(process.cwd(), file), "utf8");
    for (const line of contents.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!match || process.env[match[1]] !== undefined) continue;
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    // Missing env files are fine; CI and shells often provide env vars directly.
  }
}

const convexUrl = process.env.VITE_CONVEX_URL ?? process.env.CONVEX_URL;

if (!convexUrl) {
  throw new Error(
    "Set VITE_CONVEX_URL in .env.local or CONVEX_URL before running this seed script.",
  );
}

const image = (path) => {
  const buffer = readFileSync(resolve(process.cwd(), path));
  const extension = path.split(".").pop()?.toLowerCase();

  return {
    bytes: buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength,
    ),
    contentType: extension === "png" ? "image/png" : "image/jpeg",
  };
};

const pets = [
  {
    name: "Bella",
    breed: "Golden Retriever",
    sex: "Female",
    location: "Kathmandu",
    health: "Vaccinated and healthy",
    age: "2",
    image1: image("src/assets/img/pet1.jpg"),
    image2: image("src/assets/img/pet2.jpg"),
  },
  {
    name: "Max",
    breed: "Labrador Retriever",
    sex: "Male",
    location: "Lalitpur",
    health: "Neutered and vaccinated",
    age: "3",
    image1: image("src/assets/img/pet2.jpg"),
    image2: image("src/assets/img/pet3.jpg"),
  },
  {
    name: "Luna",
    breed: "Beagle",
    sex: "Female",
    location: "Bhaktapur",
    health: "Healthy, playful, and dewormed",
    age: "1",
    image1: image("src/assets/img/pet3.jpg"),
    image2: image("src/assets/img/3.jpg"),
  },
  {
    name: "Charlie",
    breed: "Pug",
    sex: "Male",
    location: "Kathmandu",
    health: "Recovering well after rescue",
    age: "4",
    image1: image("src/assets/img/3.jpg"),
    image2: image("src/assets/img/4.jpg"),
  },
  {
    name: "Daisy",
    breed: "Mixed Breed",
    sex: "Female",
    location: "Pokhara",
    health: "Vaccinated and dewormed",
    age: "2",
    image1: image("src/assets/img/4.jpg"),
    image2: image("src/assets/img/doggy1.jpg"),
  },
  {
    name: "Rocky",
    breed: "German Shepherd",
    sex: "Male",
    location: "Lalitpur",
    health: "Healthy and energetic",
    age: "5",
    image1: image("src/assets/img/doggy1.jpg"),
    image2: image("src/assets/img/pet1.jpg"),
  },
];

const args = {
  replace: process.argv.includes("--replace"),
  pets,
};

const seedSecret = process.env.CONVEX_SEED_SECRET ?? process.env.SEED_SECRET;
if (seedSecret) {
  args.seedSecret = seedSecret;
}

const client = new ConvexHttpClient(convexUrl);
const result = await client.action(api.seed.addDummyPets, args);

console.log(
  `Seeded ${result.inserted} dummy pets, skipped ${result.skipped} existing pets.`,
);
