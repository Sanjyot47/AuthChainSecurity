import { createHash } from "crypto";
import type { AuthTransaction } from "@shared/schema";

export class BlockchainService {
  // Calculate SHA-256 hash of a block
  static calculateHash(
    blockNumber: number,
    previousHash: string,
    timestamp: Date,
    data: string,
    nonce: number
  ): string {
    const blockData = `${blockNumber}${previousHash}${timestamp.toISOString()}${data}${nonce}`;
    return createHash("sha256").update(blockData).digest("hex");
  }

  // Mine a new block with proof-of-work (simplified version with difficulty 2)
  static mineBlock(
    blockNumber: number,
    previousHash: string,
    transactions: AuthTransaction[]
  ): { hash: string; nonce: number; timestamp: Date } {
    let nonce = 0;
    const timestamp = new Date();
    const data = JSON.stringify(transactions);
    const difficulty = 2; // Number of leading zeros required

    while (true) {
      const hash = this.calculateHash(blockNumber, previousHash, timestamp, data, nonce);
      
      // Check if hash meets difficulty requirement (starts with required number of zeros)
      if (hash.substring(0, difficulty) === "0".repeat(difficulty)) {
        return { hash, nonce, timestamp };
      }
      
      nonce++;
      
      // Prevent infinite loop in case of issues (shouldn't happen with difficulty 2)
      if (nonce > 1000000) {
        break;
      }
    }

    // Fallback (should never reach here with difficulty 2)
    const hash = this.calculateHash(blockNumber, previousHash, timestamp, data, nonce);
    return { hash, nonce, timestamp };
  }

  // Verify that a block hash is valid
  static verifyBlockHash(
    blockNumber: number,
    previousHash: string,
    timestamp: Date,
    data: string,
    nonce: number,
    hash: string
  ): boolean {
    const calculatedHash = this.calculateHash(blockNumber, previousHash, timestamp, data, nonce);
    return calculatedHash === hash;
  }

  // Hash password using SHA-256
  static hashPassword(password: string): string {
    return createHash("sha256").update(password).digest("hex");
  }
}
