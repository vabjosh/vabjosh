# Deployment Guide — Railway

## Prerequisites

- GitHub account connected to Railway
- Railway account at https://railway.com

## Steps

### 1. Create a new project

- Go to https://railway.com/new
- Click "Deploy from GitHub Repo"
- Select `vabjosh/vabjosh`

### 2. Add PostgreSQL

- In your project, click "New" → "Database" → "PostgreSQL"
- Railway auto-provisions it and sets `DATABASE_URL`

### 3. Add Redis

- Click "New" → "Database" → "Redis"
- Railway auto-provisions it and sets `REDIS_URL`

### 4. Configure the Backend service

- Click on your deployed service → "Settings"
- Set **Root Directory** to `/` (repo root, since Dockerfile uses full context)
- Set **Dockerfile Path** to `apps/backend/Dockerfile`
- Under "Variables", add:

```
NODE_ENV=production
MEDUSA_ADMIN_ONBOARDING_TYPE=default
STORE_CORS=https://your-storefront.up.railway.app
ADMIN_CORS=https://your-backend.up.railway.app
AUTH_CORS=https://your-storefront.up.railway.app,https://your-backend.up.railway.app
COOKIE_SECRET=<generate-a-random-string>
JWT_SECRET=<generate-a-random-string>
```

- `DATABASE_URL` and `REDIS_URL` are auto-injected if you link the databases

### 5. Add the Storefront service

- Click "New" → "GitHub Repo" → select the same repo again
- Set **Root Directory** to `/`
- Set **Dockerfile Path** to `apps/storefront/Dockerfile`
- Under "Variables", add:

```
NODE_ENV=production
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=<your-publishable-api-key>
NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://your-backend.up.railway.app
NEXT_PUBLIC_BASE_URL=https://your-storefront.up.railway.app
```

### 6. Link databases

- Click on the Backend service → "Variables" → "Reference"
- Link `DATABASE_URL` from PostgreSQL
- Link `REDIS_URL` from Redis

### 7. Deploy

- Railway auto-builds on push to GitHub
- Monitor logs in the Railway dashboard

## URLs after deployment

- Backend API: `https://your-backend.up.railway.app`
- Admin Panel: `https://your-backend.up.railway.app/app`
- Storefront: `https://your-storefront.up.railway.app`

## Local testing (Docker Compose)

```bash
cp apps/backend/.env.production.example apps/backend/.env
# Edit apps/backend/.env with your values
docker-compose up --build
```

- Backend: http://localhost:9000
- Storefront: http://localhost:8000
- Admin: http://localhost:9000/app
