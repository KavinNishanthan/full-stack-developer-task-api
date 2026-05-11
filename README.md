# Full-Stack Developer Task — Backend API

A RESTful API server built with **Express.js** and **TypeScript** for user authentication, onboarding, and file uploads. Uses **MongoDB** for data persistence and **AWS S3** for media storage.

---

## Tech Stack

| Layer            | Technology                                     |
| ---------------- | ---------------------------------------------- |
| **Runtime**      | Node.js                                        |
| **Framework**    | Express 5                                      |
| **Language**     | TypeScript                                     |
| **Database**     | MongoDB (via Mongoose ODM)                     |
| **Auth**         | JWT (jsonwebtoken) · bcryptjs · cookie-parser  |
| **File Upload**  | Multer · AWS S3 (@aws-sdk/client-s3)           |
| **Validation**   | Joi                                            |
| **Security**     | Helmet · CORS                                  |
| **HTTP Client**  | Axios                                          |
| **Logging**      | Morgan                                         |
| **Utilities**    | uuid · node-cron · pdfkit · json2csv · dotenv  |
| **Dev Tooling**  | ts-node-dev · concurrently · rimraf · ESLint   |
| **Realtime**     | Socket.IO                                      |

---

## Folder Structure

```
full-stack-developer-task-api/
├── src/
│   ├── index.ts                        # App entry point — Express server bootstrap
│   ├── configs/
│   │   ├── mongoose.config.ts          # MongoDB connection setup
│   │   ├── s3.config.ts                # AWS S3 client configuration
│   │   └── http-request.config.ts      # Axios instance / HTTP defaults
│   ├── constants/
│   │   ├── http-message.constant.ts    # HTTP status message strings
│   │   └── response-message.constant.ts# API response message strings
│   ├── controllers/
│   │   ├── auth.controller.ts          # Register, login, OTP verification
│   │   ├── onboarding.controller.ts    # Multi-step onboarding logic
│   │   └── upload.controller.ts        # S3 file upload handler
│   ├── helpers/
│   │   ├── cookie.helper.ts            # Cookie set/clear utilities
│   │   └── uuid.helper.ts             # UUID generation helper
│   ├── interfaces/
│   │   ├── axios.interface.ts          # Axios request/response types
│   │   └── model.interface.ts          # Mongoose model interfaces
│   ├── middlewares/
│   │   ├── auth.middleware.ts          # JWT token verification middleware
│   │   └── index.ts                    # Middleware barrel export
│   ├── models/
│   │   └── user.model.ts              # User Mongoose schema & model
│   ├── routes/
│   │   ├── index.ts                    # Route aggregator (mounts all sub-routes)
│   │   ├── auth.route.ts              # /api/auth routes
│   │   ├── onboarding.route.ts        # /api/onboarding routes
│   │   └── upload.route.ts            # /api/upload routes
│   ├── types/
│   │   └── index.ts                    # Shared TypeScript type definitions
│   └── utils/
│       └── index.ts                    # General utility functions
├── .env                                # Environment variables (DO NOT commit)
├── .eslintrc.json                      # ESLint configuration
├── .prettierrc                         # Prettier configuration
├── tsconfig.json                       # TypeScript compiler options
├── package.json                        # Dependencies & npm scripts
└── README.md
```

---

## Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- **MongoDB** — a running instance or a MongoDB Atlas connection string
- **AWS account** — with an S3 bucket for file uploads

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/KavinNishanthan/full-stack-developer-task-api.git
cd full-stack-developer-task-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root (or update the existing one):

```env
PORT=8080
MONGOURI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<db-name>?retryWrites=true&w=majority
JWT_SECRET=<your-jwt-secret>
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
OTP_EXPIRES_IN_MINUTES=10
NODE_ENV=development

# AWS S3
AWS_ACCESS_KEY_ID=<your-aws-access-key>
AWS_SECRET_ACCESS_KEY=<your-aws-secret-key>
AWS_REGION=<your-aws-region>
AWS_S3_BUCKET=<your-s3-bucket-name>
```

### 4. Run in development mode

```bash
npm run dev
```

The server will start at **http://localhost:8080** with hot-reload enabled via `ts-node-dev`.

### 5. Build for production

```bash
npm run build
npm start
```

---

## Available Scripts

| Script           | Description                                       |
| ---------------- | ------------------------------------------------- |
| `npm run dev`    | Start dev server with hot-reload (ts-node-dev)    |
| `npm run build`  | Compile TypeScript to `dist/`                     |
| `npm start`      | Run the compiled production build                 |
| `npm run dev:watch` | Watch mode with concurrently (tsc + nodemon)   |
| `npm run lint`   | Lint source files with ESLint                     |

---

## API Base URL

All routes are prefixed under `/api`:

| Route Group     | Base Path           | Description                     |
| --------------- | ------------------- | ------------------------------- |
| Authentication  | `/api/auth`         | Register, login, OTP, session   |
| Onboarding      | `/api/onboarding`   | Multi-step onboarding autosave  |
| Upload          | `/api/upload`       | Profile photo upload to S3      |

---