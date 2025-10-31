import type { 
  User, 
  InsertUser, 
  Block, 
  InsertBlock, 
  AuthTransaction, 
  InsertAuthTransaction,
  BlockchainBlock 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Blockchain block operations
  getBlocks(): Promise<Block[]>;
  getLatestBlock(): Promise<Block | undefined>;
  createBlock(block: InsertBlock): Promise<Block>;
  getBlockById(id: string): Promise<Block | undefined>;
  updateBlockData(blockId: string, data: string): Promise<void>;
  updateBlock(blockId: string, updates: { hash?: string; nonce?: number; data?: string; timestamp?: Date }): Promise<void>;

  // Auth transaction operations
  createAuthTransaction(transaction: InsertAuthTransaction): Promise<AuthTransaction>;
  getTransactionsByBlockId(blockId: string): Promise<AuthTransaction[]>;
  getAllTransactions(): Promise<AuthTransaction[]>;

  // Combined blockchain view
  getBlockchainView(): Promise<BlockchainBlock[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blocks: Map<string, Block>;
  private transactions: Map<string, AuthTransaction>;

  constructor() {
    this.users = new Map();
    this.blocks = new Map();
    this.transactions = new Map();
    
    // Initialize genesis block
    this.initializeGenesisBlock();
  }

  private async initializeGenesisBlock() {
    const genesisBlock: Block = {
      id: randomUUID(),
      blockNumber: 0,
      timestamp: new Date(),
      hash: "0000000000000000000000000000000000000000000000000000000000000000",
      previousHash: "0",
      nonce: 0,
      data: JSON.stringify([]),
    };
    this.blocks.set(genesisBlock.id, genesisBlock);
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Blockchain block operations
  async getBlocks(): Promise<Block[]> {
    return Array.from(this.blocks.values()).sort((a, b) => b.blockNumber - a.blockNumber);
  }

  async getLatestBlock(): Promise<Block | undefined> {
    const blocks = await this.getBlocks();
    return blocks[0];
  }

  async createBlock(insertBlock: InsertBlock): Promise<Block> {
    const id = randomUUID();
    const block: Block = {
      ...insertBlock,
      id,
      timestamp: new Date(),
    };
    this.blocks.set(id, block);
    return block;
  }

  async getBlockById(id: string): Promise<Block | undefined> {
    return this.blocks.get(id);
  }

  async updateBlockData(blockId: string, data: string): Promise<void> {
    const block = this.blocks.get(blockId);
    if (block) {
      block.data = data;
      this.blocks.set(blockId, block);
    }
  }

  async updateBlock(blockId: string, updates: { hash?: string; nonce?: number; data?: string; timestamp?: Date }): Promise<void> {
    const block = this.blocks.get(blockId);
    if (block) {
      if (updates.hash !== undefined) block.hash = updates.hash;
      if (updates.nonce !== undefined) block.nonce = updates.nonce;
      if (updates.data !== undefined) block.data = updates.data;
      if (updates.timestamp !== undefined) block.timestamp = updates.timestamp;
      this.blocks.set(blockId, block);
    }
  }

  // Auth transaction operations
  async createAuthTransaction(insertTransaction: InsertAuthTransaction): Promise<AuthTransaction> {
    const id = randomUUID();
    const transaction: AuthTransaction = {
      ...insertTransaction,
      id,
      timestamp: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getTransactionsByBlockId(blockId: string): Promise<AuthTransaction[]> {
    return Array.from(this.transactions.values()).filter(
      (tx) => tx.blockId === blockId
    );
  }

  async getAllTransactions(): Promise<AuthTransaction[]> {
    return Array.from(this.transactions.values());
  }

  // Combined blockchain view
  async getBlockchainView(): Promise<BlockchainBlock[]> {
    const blocks = await this.getBlocks();
    const blockchainBlocks: BlockchainBlock[] = [];

    for (const block of blocks) {
      const transactions = await this.getTransactionsByBlockId(block.id);
      blockchainBlocks.push({
        id: block.id,
        blockNumber: block.blockNumber,
        timestamp: block.timestamp.toISOString(),
        hash: block.hash,
        previousHash: block.previousHash,
        nonce: block.nonce,
        transactions: transactions,
      });
    }

    return blockchainBlocks;
  }
}

export const storage = new MemStorage();
