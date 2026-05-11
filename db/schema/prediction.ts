import { pgTable, uuid, varchar, integer, numeric, timestamp } from "drizzle-orm/pg-core";

export const prediction = pgTable("prediction", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  prediction: integer("prediction").notNull(),
  probability: numeric("probability", { precision: 5, scale: 4 }).notNull(),
  date: timestamp("date").defaultNow().notNull(),
});
