import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { BlockchainService } from "./blockchain";
import { insertUserSchema, loginSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Register new user with blockchain verification
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, passwordHash } = insertUserSchema.parse(req.body);

      // Check if username already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Username already exists",
        });
      }

      // Create user
      const user = await storage.createUser({ username, passwordHash });

      // Get latest block for blockchain
      const latestBlock = await storage.getLatestBlock();
      if (!latestBlock) {
        return res.status(500).json({
          success: false,
          message: "Blockchain initialization error",
        });
      }

      // Create new block for this registration
      const newBlockNumber = latestBlock.blockNumber + 1;
      
      // Create the block first with placeholder to get an ID
      const tempBlock = await storage.createBlock({
        blockNumber: newBlockNumber,
        hash: "placeholder",
        previousHash: latestBlock.hash,
        nonce: 0,
        data: "[]",
      });

      // Now create the actual transaction with correct blockId
      const authTransaction = await storage.createAuthTransaction({
        blockId: tempBlock.id,
        username,
        action: "register",
        credentialHash: passwordHash,
        verified: 1,
      });

      // Re-mine the block with the real transaction data
      const { hash, nonce, timestamp } = BlockchainService.mineBlock(
        newBlockNumber,
        latestBlock.hash,
        [authTransaction]
      );

      // Update the block with correct hash, nonce, timestamp, and data
      await storage.updateBlock(tempBlock.id, {
        hash,
        nonce,
        timestamp,
        data: JSON.stringify([authTransaction]),
      });

      res.json({
        success: true,
        message: "User registered successfully on blockchain",
        user: {
          id: user.id,
          username: user.username,
        },
        blockHash: hash,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      }
      
      console.error("Registration error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error during registration",
      });
    }
  });

  // Login with blockchain verification
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);

      // Find user
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid username or password",
        });
      }

      // Hash the provided password and compare
      const passwordHash = BlockchainService.hashPassword(password);
      if (passwordHash !== user.passwordHash) {
        return res.status(401).json({
          success: false,
          message: "Invalid username or password",
        });
      }

      // Get latest block for blockchain
      const latestBlock = await storage.getLatestBlock();
      if (!latestBlock) {
        return res.status(500).json({
          success: false,
          message: "Blockchain error",
        });
      }

      // Create new block for this login
      const newBlockNumber = latestBlock.blockNumber + 1;
      
      // Create the block first with placeholder to get an ID
      const tempBlock = await storage.createBlock({
        blockNumber: newBlockNumber,
        hash: "placeholder",
        previousHash: latestBlock.hash,
        nonce: 0,
        data: "[]",
      });

      // Now create the actual transaction with correct blockId
      const authTransaction = await storage.createAuthTransaction({
        blockId: tempBlock.id,
        username,
        action: "login",
        credentialHash: passwordHash,
        verified: 1,
      });

      // Re-mine the block with the real transaction data
      const { hash, nonce, timestamp } = BlockchainService.mineBlock(
        newBlockNumber,
        latestBlock.hash,
        [authTransaction]
      );

      // Update the block with correct hash, nonce, timestamp, and data
      await storage.updateBlock(tempBlock.id, {
        hash,
        nonce,
        timestamp,
        data: JSON.stringify([authTransaction]),
      });

      res.json({
        success: true,
        message: "Login verified on blockchain",
        user: {
          id: user.id,
          username: user.username,
        },
        blockHash: hash,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      }
      
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error during login",
      });
    }
  });

  // Get all blockchain blocks with transactions
  app.get("/api/blocks", async (req, res) => {
    try {
      const blockchainView = await storage.getBlockchainView();
      
      // Filter out genesis block for cleaner UI
      const userBlocks = blockchainView.filter(block => block.blockNumber > 0);
      
      res.json(userBlocks);
    } catch (error) {
      console.error("Error fetching blocks:", error);
      res.status(500).json({
        success: false,
        message: "Error fetching blockchain data",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
