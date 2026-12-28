import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const pregnancies = sqliteTable("pregnancies", {
    id: text("id").primaryKey(),
    lmp: text("lmp"),
    dueDate: text("due_date").notNull(),
    datingSource: text("dating_source", {
        enum: ["lmp", "ultrasound", "transfer", "retrieval", "manual"],
    }).notNull(),
    scanDate: text("scan_date"),
    gestationalDaysAtScan: integer("gestational_days_at_scan"),
    babies: integer("babies").notNull().default(1),
    createdAt: text("created_at").notNull(),
    endedAt: text("ended_at"),
});

export type PregnancyRow = typeof pregnancies.$inferSelect;

export type NewPregnancyRow = typeof pregnancies.$inferInsert;
