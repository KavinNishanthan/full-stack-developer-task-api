#!/bin/bash

# DEFINITIONS
PURPLE='\033[0;35m'
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Step 1
printf "${PURPLE}Generating package.json${NC}\n"
npm init -y

# Step 2
printf "${PURPLE}Installing core dependencies${NC}\n"
npm install express dotenv cors helmet morgan mongoose jsonwebtoken bcryptjs uuid axios socket.io node-cron pdfkit json2csv joi

# Step 3
printf "${PURPLE}Installing TypeScript and type definitions${NC}\n"
npm install -D typescript ts-node ts-node-dev @types/express @types/node @types/cors @types/morgan @types/jsonwebtoken @types/bcryptjs @types/uuid @types/node-cron @types/pdfkit

# Step 4
printf "${PURPLE}Installing dev tooling${NC}\n"
npm install -D concurrently rimraf

# Step 5
printf "${PURPLE}Generating tsconfig.json${NC}\n"
npx tsc --init --outDir ./dist --rootDir ./src --esModuleInterop true --resolveJsonModule true --strict true --skipLibCheck true

# Step 6
printf "${PURPLE}Generating .gitignore${NC}\n"
cat > .gitignore << 'EOF'
/node_modules
/dist
/build
.env
.env.local
.DS_Store
*.log
EOF

# Step 7
printf "${PURPLE}Generating .env${NC}\n"
cat > .env << 'EOF'
PORT=5000
MONGODB_URI=mongodb+srv://your_user:your_pass@cluster.mongodb.net/shopmanager
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GST_RATE=18
OTP_EXPIRES_IN_MINUTES=10
NODE_ENV=development
EOF

# Step 8
printf "${PURPLE}Generating .prettierrc${NC}\n"
cat > .prettierrc << 'EOF'
{
  "trailingComma": "none",
  "tabWidth": 2,
  "semi": true,
  "singleQuote": true,
  "printWidth": 120
}
EOF

# Step 9
printf "${PURPLE}Generating .eslintrc.json${NC}\n"
cat > .eslintrc.json << 'EOF'
{
  "parser": "@typescript-eslint/parser",
  "extends": ["eslint:recommended", "plugin:@typescript-eslint/recommended"],
  "rules": {
    "@typescript-eslint/no-unused-vars": "warn",
    "@typescript-eslint/explicit-function-return-type": "off"
  }
}
EOF

# Step 10
printf "${PURPLE}Generating folder structure${NC}\n"
mkdir -p src/configs
mkdir -p src/controllers
mkdir -p src/middlewares
mkdir -p src/models
mkdir -p src/routes
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/interfaces
mkdir -p src/helpers
mkdir -p src/constants
mkdir -p src/jobs

# Create entry point
touch src/index.ts

# Create placeholder files in each folder
for dir in configs controllers middlewares models routes types utils interfaces helpers constants jobs validators seeders; do
  touch src/$dir/index.ts
done

# Step 11
printf "${PURPLE}Updating package.json scripts${NC}\n"
# Use node to safely inject scripts into package.json
node -e "
const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
pkg.scripts = {
  'build': 'rimraf dist && npx tsc',
  'start': 'node dist/index.js',
  'dev': 'ts-node-dev --respawn --transpile-only src/index.ts',
  'dev:watch': 'concurrently \"npx tsc --watch\" \"nodemon -q dist/index.js\"',
  'seed': 'ts-node src/seeders/index.ts',
  'lint': 'eslint src/**/*.ts'
};
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));
console.log('package.json scripts updated');
"

# Step 12
printf "${PURPLE}Creating SETUP.md${NC}\n"
cat > SETUP.md << 'EOF'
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
EOF

# Fix permissions
username=$(whoami)
current_dir=$(basename "$(pwd)")
sudo chown -R "$username" .

# Done
printf "\n"
printf "${GREEN}*************************************************${NC}\n"
printf "${GREEN}***                                           ***${NC}\n"
printf "${GREEN}***     PROJECT CREATED SUCCESSFULLY          ***${NC}\n"
printf "${GREEN}***                                           ***${NC}\n"
printf "${GREEN}***           SHOP MANAGER BACKEND            ***${NC}\n"
printf "${GREEN}*************************************************${NC}\n"
printf "\n"
printf "Next steps:\n"
printf "  1. Update ${PURPLE}.env${NC} with your MongoDB URI and JWT secret\n"
printf "  2. Run ${PURPLE}npm run dev${NC} to start the dev server\n"
printf "  3. Run ${PURPLE}npm run seed${NC} to populate sample data\n"
printf "\n"