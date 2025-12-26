import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values"; // it is the validator

export default defineSchema({
    todos: defineTable({
        text: v.string(),
        isCompleted: v.boolean()
    })
});