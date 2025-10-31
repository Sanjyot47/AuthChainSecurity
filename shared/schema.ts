import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table - stores user credentials with blockchain-hashed passwords
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Blockchain blocks table - simulates distributed ledger
export const blocks = pgTable("blocks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  blockNumber: integer("block_number").notNull().unique(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  hash: text("hash").notNull(),
  previousHash: text("previous_hash").notNull(),
  nonce: integer("nonce").notNull(),
  data: text("data").notNull(), // JSON string of transactions
});

// Authentication transactions - records each auth event on the blockchain
export const authTransactions = pgTable("auth_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  blockId: varchar("block_id").notNull(),
  username: text("username").notNull(),
  action: text("action").notNull(), // 'register' or 'login'
  credentialHash: text("credential_hash").notNull(),
  verified: integer("verified").notNull().default(1), // 1 for verified, 0 for pending
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

// Insert schemas for validation
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
}).extend({
  username: z.string().min(3, "Username must be at least 3 characters").max(30),
  passwordHash: z.string().min(1),
});

export const insertBlockSchema = createInsertSchema(blocks).omit({
  id: true,
  timestamp: true,
});

export const insertAuthTransactionSchema = createInsertSchema(authTransactions).omit({
  id: true,
  timestamp: true,
});

// Login schema for authentication
export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

// Types for TypeScript
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertBlock = z.infer<typeof insertBlockSchema>;
export type Block = typeof blocks.$inferSelect;
export type InsertAuthTransaction = z.infer<typeof insertAuthTransactionSchema>;
export type AuthTransaction = typeof authTransactions.$inferSelect;
export type LoginData = z.infer<typeof loginSchema>;

// Frontend-specific types for blockchain visualization
export type BlockchainBlock = {
  id: string;
  blockNumber: number;
  timestamp: string;
  hash: string;
  previousHash: string;
  nonce: number;
  transactions: AuthTransaction[];
};

export type AuthResponse = {
  success: boolean;
  message: string;
  user?: {
    id: string;
    username: string;
  };
  blockHash?: string;
};
