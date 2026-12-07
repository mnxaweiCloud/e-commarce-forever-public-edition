# FOREVER. E-Commerce Platform

A full-stack MERN e-commerce application featuring a customer storefront (`client/`), an administrator dashboard (`admin/`), and an Express + MongoDB REST API (`server/`).

## Tech Stack

- **Backend (`server/`)**: Node.js, Express, MongoDB & Mongoose, JWT authentication, `bcryptjs`, `multer`, `dotenv`
- **Storefront (`client/`)**: React 18, React Router v6, Axios, React Toastify, Tailwind CSS, Webpack 5
- **Admin Dashboard (`admin/`)**: React 18, React Router v6, Axios, React Toastify, Tailwind CSS, Webpack 5

## Project Structure

```text
.
├── admin/          # Admin panel (product management & order status updates)
├── client/         # Customer storefront (catalog, cart, checkout, orders)
├── server/         # REST API, Mongoose models, auth middleware & seed script
└── forever-assets/ # Static product and UI media assets
```

## Prerequisites

- Node.js (v18+ recommended) and npm
- A MongoDB database (MongoDB Atlas or local MongoDB instance)

## Environment Configuration

Copy each `.env.example` file to `.env` and fill in your own credentials before running the apps. Never commit real `.env` files to a public repository.

### 1. Server (`server/.env`)

```bash
cp server/.env.example server/.env
```

Variables in `server/.env.example`:

- `PORT` — API server port (default: `5000`)
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — Secret key for signing JWT tokens
- `ADMIN_EMAIL` — Administrator login email
- `ADMIN_PASSWORD` — Administrator login password
- `CLIENT_ORIGIN` — Allowed storefront origin for CORS (default: `http://localhost:3000`)

### 2. Client (`client/.env`)

```bash
cp client/.env.example client/.env
```

Variables in `client/.env.example`:

- `REACT_APP_BACKEND_URL` — Backend API base URL (default: `http://localhost:5000`)
- `REACT_APP_ADMIN_URL` — Admin dashboard URL (default: `http://localhost:3001`)

### 3. Admin (`admin/.env`)

```bash
cp admin/.env.example admin/.env
```

Variables in `admin/.env.example`:

- `REACT_APP_BACKEND_URL` — Backend API base URL (default: `http://localhost:5000`)
- `REACT_APP_CLIENT_URL` — Customer storefront URL (default: `http://localhost:3000`)

## Installation & Seeding

Install dependencies for each workspace:

```bash
npm --prefix server install
npm --prefix client install
npm --prefix admin install
```

Seed the MongoDB database with the product catalog, demo customer account, and sample orders:

```bash
node server/seed.js
```

## Running Locally

Start each service in its own terminal:

```bash
# Backend API (http://localhost:5000)
npm --prefix server run dev

# Customer Storefront (http://localhost:3000)
npm --prefix client start

# Admin Dashboard (http://localhost:3001)
npm --prefix admin start
```

## Production Builds

```bash
npm --prefix client run build
npm --prefix admin run build
```
