# CODXCURE - MERN Stack Website

Premium software house website built with **MongoDB, Express, React, and Node.js**.

## Project Structure

```
Codxcure/
├── client/          # React (Vite) frontend
├── server/          # Express + MongoDB backend
├── scripts/         # Build utilities
└── package.json     # Root scripts
```

## Requirements

- Node.js 18+
- MongoDB (local or MongoDB Atlas)

## Setup

1. **Install dependencies**
   ```bash
   npm run install-all
   ```

2. **Configure environment**
   - Copy `server/.env.example` to `server/.env`
   - Set your `MONGODB_URI` (local or Atlas connection string)

3. **Extract page content from original HTML**
   ```bash
   npm run extract-pages
   ```

4. **Run development**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Production / Live Deployment

### Option 1: Render / Railway / VPS

1. Push code to GitHub
2. Set environment variables:
   - `MONGODB_URI` = your MongoDB Atlas URI
   - `NODE_ENV` = production
   - `PORT` = 5000 (or platform default)
3. Build command: `npm run build`
4. Start command: `cross-env NODE_ENV=production node server/index.js`

### Option 2: Separate Frontend + Backend

- **Frontend**: Deploy `client/dist` to Vercel/Netlify
- **Backend**: Deploy `server/` to Render/Railway
- Set `VITE_API_URL=https://your-api.com/api` before building client

### MongoDB Atlas (Free)

1. Create account at https://www.mongodb.com/atlas
2. Create a free cluster
3. Get connection string and add to `server/.env`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| GET | /api/stats | Website statistics |
| GET | /api/services | All services |
| GET | /api/portfolio | Portfolio items |
| POST | /api/contact | Contact form submission |
| POST | /api/requests | Service quote request |

## Pages

- `/` - Home
- `/about` - About Us
- `/services` - Services (with quote modals)
- `/portfolio` - Portfolio
- `/contact` - Contact form
- `/admin` - Admin dashboard
