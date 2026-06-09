import { query } from "./_generated/server";
import { requireAdmin } from "./auth";

const count = async (ctx: any, table: string) => {
  const rows = await ctx.db.query(table).collect();
  return rows.length;
};

export const allCounts = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const [
      pets,
      users,
      contacts,
      donatedPets,
      visitors,
      petEnquiries,
      subscribers,
    ] = await Promise.all([
      count(ctx, "pets"),
      count(ctx, "users"),
      count(ctx, "contacts"),
      count(ctx, "donatedPets"),
      count(ctx, "visitBookings"),
      count(ctx, "petEnquiries"),
      count(ctx, "subscribers"),
    ]);

    return {
      pets,
      users,
      contacts,
      donatedPets,
      visitors,
      petEnquiries,
      subscribers,
    };
  },
});
