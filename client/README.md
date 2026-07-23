# Client

React + Vite frontend for the 2FA authentication app.

## What it does

- Handles login and registration
- Shows the profile dashboard
- Manages 2FA setup and verification UI
- Persists auth state in Redux

## Setup

```bash
cd client
npm install
```

## Run

```bash
npm run dev
```

The app runs on the Vite dev server, usually at `http://localhost:5173`.

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Folder Overview

- `src/pages/` - page-level screens
- `src/components/` - reusable UI pieces and layout
- `src/redux/` - Redux state, actions, and reducers
- `src/lib/` - API, validation, and utilities
- `src/hoc/` - auth and loading wrappers
