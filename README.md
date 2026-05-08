# GrantChain

> Decentralized grant disbursement platform with milestone-based USDC release on Stellar.

GrantChain connects grant makers with grantees through a transparent, trustless escrow system built on Soroban smart contracts. Grant makers lock USDC into an on-chain escrow; funds release automatically as milestones are verified and approved.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query v5 |
| Backend | Node.js, Express, TypeScript, Prisma, PostgreSQL |
| Smart Contracts | Rust, Soroban SDK, Stellar network |
| Payments | USDC on Stellar |

## Architecture
Client (React) → REST API (Express) → PostgreSQL
↕
Soroban Smart Contract (Stellar)

## Getting Started

### Prerequisites
- Node.js >= 20
- PostgreSQL
- Rust + Soroban CLI (`cargo install soroban-cli`)

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

### Contracts
```bash
cd contracts
cargo build
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## License

MIT