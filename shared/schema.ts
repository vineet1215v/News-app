import { mysqlTable, text, int, varchar } from "drizzle-orm/mysql-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const stats = mysqlTable("stats", {
  id: int("id").primaryKey().autoincrement(),
  label: varchar("label", { length: 255 }).notNull(),
  value: varchar("value", { length: 255 }).notNull(),
  order: int("order").notNull(),
});

export const features = mysqlTable("features", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 255 }).notNull(), // Lucide icon name
});

export const posts = mysqlTable("posts", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  imageUrl: varchar("image_url", { length: 500 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(), // 'blog' or 'update'
  date: varchar("date", { length: 50 }).notNull(),
  readTime: varchar("read_time", { length: 50 }),
  link: varchar("link", { length: 500 }),
});

export const users = mysqlTable("users", {
  id: int("id").primaryKey().autoincrement(),
  firstName: varchar("first_name", { length: 50 }).notNull(),
  lastName: varchar("last_name", { length: 50 }).notNull(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  age: int("age").notNull(),
  location: varchar("location", { length: 100 }).notNull(),
  role: varchar("role", { length: 20 }).notNull(), // 'user', 'admin', 'news_reporter'
});

export const insertStatSchema = createInsertSchema(stats).omit({ id: true });
export const insertFeatureSchema = createInsertSchema(features).omit({ id: true });
export const insertPostSchema = createInsertSchema(posts).omit({ id: true });
export const insertUserSchema = createInsertSchema(users).omit({ id: true });

export type Stat = typeof stats.$inferSelect;
export type InsertStat = z.infer<typeof insertStatSchema>;
export type Feature = typeof features.$inferSelect;
export type InsertFeature = z.infer<typeof insertFeatureSchema>;
export type Post = typeof posts.$inferSelect;
export type InsertPost = z.infer<typeof insertPostSchema>;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
