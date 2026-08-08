# Task - Pangan

A task management application with a Next.js frontend and an Express + Prisma (PostgreSQL) backend.

## Project Structure

```
.
├── client/   Next.js frontend (port 3000)
└── server/   Express API backend (port 5000)
```

## Prerequisites

- [Node.js](https://nodejs.org/) v20 or later
- npm (bundled with Node.js)
- A PostgreSQL database (e.g. [Neon](https://neon.tech/)) — a connection string is required for the server

## Setup

### 1. Clone and install dependencies

Install dependencies separately for each app:

```bash
cd server
npm install

cd ../client
npm install
```

### 2. Configure environment variables

**`server/.env`**

```env
DATABASE_URL=your_postgresql_connection_string
PORT=5000
```

**`client/.env.local`**

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Set up the database

From the `server` directory, apply Prisma migrations to your database:

```bash
cd server
npx prisma migrate dev
```

This creates the `Task` table and generates the Prisma client.

## Running the Applications

Both apps run independently and need to be started in separate terminals.

**Start the backend** (from `server/`):

```bash
npm run dev
```

Runs on [http://localhost:5000](http://localhost:5000).

**Start the frontend** (from `client/`):

```bash
npm run dev
```

Runs on [http://localhost:3000](http://localhost:3000).

Once both are running, open [http://localhost:3000](http://localhost:3000) in your browser.

## Dependencies

### Client (`client/package.json`)

| Package | Purpose |
|---|---|
| next | React framework |
| react / react-dom | UI library |
| react-icons | Icon set |
| tailwindcss | Styling |
| typescript | Type checking |
| eslint | Linting |

### Server (`server/package.json`)

| Package | Purpose |
|---|---|
| express | HTTP server / API routing |
| @prisma/client / prisma | Database ORM and migrations |
| cors | Cross-origin requests from the client |
| dotenv | Environment variable loading |
| tsx | TypeScript execution in dev mode |
| typescript | Type checking |

## Build for Production

**Server:**

```bash
cd server
npm run build
npm start
```

**Client:**

```bash
cd client
npm run build
npm start
```
