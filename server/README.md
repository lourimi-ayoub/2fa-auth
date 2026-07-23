# Server

NestJS backend for the 2FA authentication app.

## What it does

- Registers and logs in users
- Generates and verifies OTP codes
- Stores users in MongoDB through Prisma

## Setup

```bash
cd server
npm install
```

Set the database URL in `server/.env`:

```env
DATABASE_URL="mongodb+srv://USER:PASSWORD@cluster.mongodb.net/two-factor-auth?appName=Cluster0"
```

## Run

```bash
npm run start:dev
```

The API runs on `http://localhost:4000` and uses the `/api` prefix.

## Build

```bash
npm run build
```

## Prisma Commands

```bash
npm run db:generate
npm run db:push
```

## Folder Overview

- `src/auth/` - controller, service, and module for auth routes
- `src/dto/` - request DTOs
- `src/interfaces/` - response interfaces
- `src/lib/` - helper functions
- `src/prisma.service.ts` - shared Prisma client service
- `prisma/schema.prisma` - Prisma schema and MongoDB model

## Notes

- Prisma connects during app startup, so the MongoDB connection must be valid before running the server.
- If you change the Prisma schema, regenerate the client before restarting the app.
