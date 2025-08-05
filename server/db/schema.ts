import {integer, pgTable, varchar} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", t => ({
    id: t.integer().primaryKey().generatedAlwaysAsIdentity(),

}));


export const postsTable = pgTable("posts", t => ({
    id: t.serial('id').notNull().primaryKey(),
    title: t.varchar("title").notNull(),
    description: t.varchar("description").notNull(),
    createdAt: t.timestamp('created_at').notNull().defaultNow(),
    updatedAt: t.timestamp('updated_at').notNull().defaultNow().$onUpdateFn(() => new Date(Date.now()))
}))

export  type Post = typeof postsTable.$inferSelect;