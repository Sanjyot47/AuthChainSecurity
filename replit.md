# AuthChain - Blockchain-Based Decentralized Authentication

## Overview

AuthChain is a blockchain-based authentication prototype designed to demonstrate decentralized, tamper-proof credential verification for fintech applications. The application showcases how blockchain principles can eliminate single points of failure in traditional authentication systems by distributing authentication data across a cryptographically-linked ledger.

The system implements a simplified proof-of-work blockchain where each authentication event (registration or login) creates a new block containing transaction data. Password credentials are hashed using SHA-256, and blocks are cryptographically linked through hash chaining to ensure immutability and transparency.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18+ with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **State Management:** TanStack Query (React Query) for server state
- **UI Components:** Radix UI primitives with shadcn/ui component library
- **Styling:** Tailwind CSS with custom design system
- **Forms:** React Hook Form with Zod validation

**Design System:**
The application follows a fintech-inspired design approach with reference to Stripe, Plaid, and Linear, emphasizing trust, clarity, and security-first aesthetics. The design uses:
- Typography: Inter (primary) and JetBrains Mono (technical content)
- Custom color system with HSL variables supporting light/dark themes
- Consistent spacing primitives based on Tailwind's scale
- Component variants using class-variance-authority

**Component Structure:**
- Single-page application with modular section components (Hero, Features, Comparison, How It Works, Blockchain Explorer)
- Reusable UI primitives in `client/src/components/ui/`
- Custom authentication and blockchain visualization components
- Theme toggle for light/dark mode support

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with Express
- **Language:** TypeScript with ES modules
- **Database ORM:** Drizzle ORM
- **Session Management:** In-memory storage (development) with extensibility for PostgreSQL
- **Build Tool:** Vite for frontend, esbuild for backend

**API Design:**
RESTful API with the following key endpoints:
- `POST /api/auth/register` - User registration with blockchain verification
- `POST /api/auth/login` - Authentication against blockchain ledger
- `GET /api/blocks` - Retrieve blockchain view with transactions

**Blockchain Service:**
Custom blockchain implementation (`server/blockchain.ts`) featuring:
- SHA-256 hashing algorithm for block integrity
- Simplified proof-of-work mining (difficulty 2)
- Block validation and hash verification
- Genesis block initialization

**Storage Layer:**
Abstracted storage interface (`IStorage`) with in-memory implementation for development. The architecture supports easy migration to persistent storage:
- Users table: id, username, passwordHash, createdAt
- Blocks table: id, blockNumber, timestamp, hash, previousHash, nonce, data
- AuthTransactions table: id, blockId, username, action, credentialHash, verified, timestamp

**Data Flow:**
1. Client submits credentials → Server validates with Zod schema
2. Password hashed with SHA-256 → Transaction created
3. New block mined with proof-of-work → Block linked to previous hash
4. Transaction stored in block data → Blockchain state updated
5. Client receives confirmation → UI updates via React Query invalidation

### External Dependencies

**UI Component Libraries:**
- **Radix UI:** Headless, accessible component primitives (@radix-ui/react-*)
- **shadcn/ui:** Pre-styled components built on Radix UI
- **Lucide React:** Icon library for consistent iconography
- **cmdk:** Command menu component

**Data & Forms:**
- **TanStack Query v5:** Server state management and caching
- **React Hook Form:** Form state management
- **Zod:** Schema validation for forms and API payloads
- **date-fns:** Date formatting and manipulation

**Cryptography:**
- **crypto-js:** SHA-256 hashing for password credentials
- **Node.js crypto:** Built-in crypto for blockchain hashing

**Database & ORM:**
- **Drizzle ORM:** Type-safe SQL ORM with PostgreSQL dialect
- **@neondatabase/serverless:** PostgreSQL driver for Neon Database
- **drizzle-zod:** Schema validation integration

**Development Tools:**
- **Vite:** Frontend build tool and dev server
- **TypeScript:** Type safety across full stack
- **Tailwind CSS:** Utility-first CSS framework
- **PostCSS & Autoprefixer:** CSS processing

**Deployment Configuration:**
- Environment variable `DATABASE_URL` required for PostgreSQL connection
- Development mode uses in-memory storage
- Production build separates frontend (Vite) and backend (esbuild) compilation

**Font Resources:**
- Google Fonts CDN: Inter and JetBrains Mono families

**Session Management:**
- `connect-pg-simple`: PostgreSQL session store for Express (ready for production)
- In-memory fallback for development environment