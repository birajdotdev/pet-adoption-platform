/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as contacts from "../contacts.js";
import type * as donatedPets from "../donatedPets.js";
import type * as emails from "../emails.js";
import type * as petEnquiries from "../petEnquiries.js";
import type * as pets from "../pets.js";
import type * as seed from "../seed.js";
import type * as stats from "../stats.js";
import type * as subscribers from "../subscribers.js";
import type * as users from "../users.js";
import type * as visitBookings from "../visitBookings.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  contacts: typeof contacts;
  donatedPets: typeof donatedPets;
  emails: typeof emails;
  petEnquiries: typeof petEnquiries;
  pets: typeof pets;
  seed: typeof seed;
  stats: typeof stats;
  subscribers: typeof subscribers;
  users: typeof users;
  visitBookings: typeof visitBookings;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  resend: import("@convex-dev/resend/_generated/component.js").ComponentApi<"resend">;
};
