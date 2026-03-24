import { ConvexError, v } from "convex/values";
import { mutation, query } from "../_generated/server";

export const record = mutation({
  args: {
    action: v.string(),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity === null) {
      throw new ConvexError({
        code: "UNAUTHORIZED",
        message: "Identity not found",
      });
    }

    const orgId = identity.orgId as string;

    if (!orgId) {
      throw new ConvexError({
        code: "UNAUTHORIZED",
        message: "Organization not found",
      });
    }

    await ctx.db.insert("userActivities", {
      userId: identity.subject,
      organizationId: orgId,
      action: args.action,
      metadata: args.metadata,
      timestamp: Date.now(),
      sessionType: "dashboard",
    });
  },
});

export const getMany = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity === null) {
      throw new ConvexError({
        code: "UNAUTHORIZED",
        message: "Identity not found",
      });
    }

    const orgId = identity.orgId as string;

    if (!orgId) {
      throw new ConvexError({
        code: "UNAUTHORIZED",
        message: "Organization not found",
      });
    }

    return await ctx.db
      .query("userActivities")
      .withIndex("by_organization_id", (q) =>
        q.eq("organizationId", orgId)
      )
      .order("desc")
      .take(100);
  },
});
