import { pgTable, integer, varchar } from "drizzle-orm/pg-core";


//User Table
export const usersTable = pgTable("users",{
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 25 }).notNull(),
  email: varchar({ length: 50 }).notNull(),
  password: varchar({ length: 100 }).notNull(),
})


// Export all tables
export const schema = {
    usersTable
};
