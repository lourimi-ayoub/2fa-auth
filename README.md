# 2FA React + Nest App

Full-stack two-factor authentication demo with a React client and a NestJS API backed by Prisma and MongoDB.
This project is mainly for learning and education, so other developers can understand how 2FA works in a real project.

## Educational Purpose

- Learn how a 2FA flow is built in a full-stack app
- See how React, NestJS, Prisma, and MongoDB work together
- Use the code as a reference for study and practice

## Project Structure

- `client/` - Vite + React frontend
- `server/` - NestJS backend

## Prerequisites

- Node.js 18+ recommended
- MongoDB Atlas or a local MongoDB instance

## Setup

Install dependencies in each folder:

```bash
cd client
npm install

cd ../server
npm install
```

Set the backend database connection in `server/.env`:

```env
DATABASE_URL="mongodb+srv://USER:PASSWORD@cluster.mongodb.net/two-factor-auth?appName=Cluster0"
```

## Run

Start the backend:

```bash
cd server
npm run start:dev
```

Start the frontend in a second terminal:

```bash
cd client
npm run dev
```

The backend runs on `http://localhost:4000` and the frontend uses the Vite default port.

## Main Features

- User registration and login
- Profile page
- Two-factor authentication setup and verification
- Redux state persistence on the client

## Useful Commands

### Client

- `npm run dev` - start Vite dev server
- `npm run build` - build the frontend
- `npm run lint` - run frontend lint checks

### Server

- `npm run start:dev` - start Nest in watch mode
- `npm run build` - compile the backend
- `npm run lint` - run backend lint checks
- `npm run db:generate` - regenerate Prisma client
- `npm run db:push` - push Prisma schema to MongoDB

## Notes

- The server uses Prisma and connects during startup, so the database must be reachable before you run it.
- If you change the Prisma schema, run `npm run db:generate` in `server/`.
