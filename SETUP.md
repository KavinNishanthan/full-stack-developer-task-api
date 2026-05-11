# Backend Setup Guide

## Tech Stack
- Node.js + Express.js
- TypeScript
- MongoDB + Mongoose
- JWT Authentication (OTP-based, no password)
- Joi (request body validation)

## Scripts
| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload (ts-node-dev) |
| `npm run build` | Compile TypeScript to /dist |
| `npm start` | Run compiled production build |
| `npm run seed` | Seed database with sample data |
| `npm run lint` | Lint TypeScript files |

## Folder Structure
```
src/
├── configs/        # DB connection, env config
├── controllers/    # Route handler functions
├── middlewares/    # Auth, error handler, role guard
├── models/         # Mongoose schemas
├── routes/         # Express routers
├── types/          # TypeScript type definitions
├── interfaces/     # Mongoose document interfaces
├── utils/          # ApiResponse, ApiError, helpers
├── helpers/        # OTP generator, invoice number, GST calc
├── constants/      # Enums, static values
├── jobs/           # node-cron scheduled jobs
├── validators/     # Request body validators
└── seeders/        # Dev seed data
```

## Environment Variables (.env)
```
PORT=5000
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GST_RATE=18
OTP_EXPIRES_IN_MINUTES=10
NODE_ENV=development
```

## tsconfig.json — required options
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "skipLibCheck": true
  }
}
```
