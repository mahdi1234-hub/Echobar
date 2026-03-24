import { v } from "convex/values";
import { internalMutation, internalQuery } from "../_generated/server";

export const record = internalMutation({
  args: {
    userId: v.optional(v.string()),
    organizationId: v.optional(v.string()),
    action: v.string(),
    metadata: v.optional(v.any()),
    sessionType: v.optional(v.string()),
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("userActivities", {
      userId: args.userId,
      organizationId: args.organizationId,
      action: args.action,
      metadata: args.metadata,
      timestamp: Date.now(),
      sessionType: args.sessionType,
      ipAddress: args.ipAddress,
      userAgent: args.userAgent,
    });
  },
});

export const getByOrganizationId = internalQuery({
  args: {
    organizationId: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("userActivities")
      .withIndex("by_organization_id", (q) =>
        q.eq("organizationId", args.organizationId)
      )
      .order("desc")
      .take(100);
  },
});
