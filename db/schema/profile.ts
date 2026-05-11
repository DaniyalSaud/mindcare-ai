import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const profile = pgTable("profile", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  country: varchar("country", { length: 255 }).notNull(),
  gender: varchar("gender", { length: 255 }).notNull(),
});
