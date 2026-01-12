# Pocket Tutor Production Deployment Guide

This guide provides step-by-step instructions for deploying the Pocket Tutor application to production using Vercel (frontend), Railway (backend & AI service), and Supabase (database).

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Supabase Setup](#supabase-setup)
3. [Frontend Deployment (Vercel)](#frontend-deployment-vercel)
4. [Backend Deployment (Railway)](#backend-deployment-railway)
5. [AI Service Deployment (Railway)](#ai-service-deployment-railway)
6. [Environment Variables](#environment-variables)
7. [Post-Deployment Verification](#post-deployment-verification)
8. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Prerequisites

Before deploying, ensure you have:
- ✅ GitHub account with repository access
- ✅ Vercel account (sign up at vercel.com)
- ✅ Railway account (sign up at railway.app)
- ✅ Supabase account (sign up at supabase.com)
- ✅ OpenAI API key (get from platform.openai.com)
- ✅ Git installed locally
- ✅ Node.js 18+ and npm installed
- ✅ Python 3.9+ installed (for local AI service testing)

---

## Supabase Setup

### Step 1: Create Supabase Project

1. Log in to [Supabase Dashboard](https://app.supabase.com)
2. Click **"New Project"**
3. Fill in project details:
   - **Project Name**: pocket-tutor-prod
   - **Database Password**: Generate strong password (save it!)
   - **Region**: Choose closest to your users
   - **Plan**: Free tier works for MVP, upgrade as needed
4. Click **"Create new project"** and wait for provisioning (~2 minutes)

### Step 2: Run Database Migrations

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Link your project:
```bash
cd /home/engine/project
supabase link --project-ref YOUR_PROJECT_REF
```

Find your project ref in Supabase Dashboard → Settings → General → Reference ID

3. Run migrations:
```bash
supabase db push
```

This will create all necessary tables:
- `users` - User profiles
- `chat_sessions` - Learning sessions
- `chat_messages` - Conversation history
- `user_preferences` - User settings
- `learning_progress` - Progress tracking

### Step 3: Get API Credentials

From Supabase Dashboard → Settings → API:

- **Project URL**: `https://[project-ref].supabase.co`
- **Anon Key**: Public key for frontend (safe to expose)
- **Service Role Key**: Private key for backend (keep secret!)

Save these for environment variable setup.

### Step 4: Configure Authentication

1. Go to Authentication → Providers
2. Enable **Email** provider
3. Configure email templates (optional but recommended):
   - Confirmation email
   - Password reset email
   - Magic link email
4. Set **Site URL** to your Vercel frontend URL (will add after frontend deployment)
5. Add **Redirect URLs**:
   - `http://localhost:3000/**` (for development)
   - `https://your-domain.vercel.app/**` (for production)

### Step 5: Enable Row Level Security (RLS)

RLS policies are already configured in the migration, but verify:
1. Go to Database → Tables
2. Check each table has RLS enabled (shield icon)
3. Review policies in Database → Policies

---

## Frontend Deployment (Vercel)

### Step 1: Prepare Repository

Ensure your repository has the correct structure:
```
pocket-tutor-main/
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── vercel.json
└── vercel.json (root)
```

### Step 2: Create Environment Variables File

Create `frontend/.env.production.local` (for local testing):
```bash
VITE_SUPABASE_URL=https://[your-project-ref].supabase.co
VITE_SUPABASE_ANON_KEY=[your-anon-key]
```

**Important**: Do NOT commit `.env.production.local` to Git!

### Step 3: Deploy to Vercel

#### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure build settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Add Environment Variables:
   - `VITE_SUPABASE_URL` = `https://[project-ref].supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `[your-anon-key]`
6. Click **"Deploy"**
7. Wait for deployment to complete (~2-3 minutes)
8. Copy your production URL (e.g., `https://pocket-tutor.vercel.app`)

#### Option B: Deploy via CLI

```bash
cd frontend
npm install -g vercel
vercel login
vercel --prod
```

Follow prompts and add environment variables when asked.

### Step 4: Configure Custom Domain (Optional)

1. In Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate provisioning (~5 minutes)
5. Update Supabase redirect URLs with custom domain

### Step 5: Enable Vercel Analytics (Optional)

1. In Vercel Dashboard → Analytics
2. Enable Web Analytics
3. Add analytics script to your app (automatic in recent Vercel deployments)

---

## Backend Deployment (Railway)

### Step 1: Create Railway Project

1. Go to [Railway Dashboard](https://railway.app/dashboard)
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository
4. Railway will detect Node.js project automatically

### Step 2: Configure Backend Service

1. In Railway Dashboard, click **"New"** → **"GitHub Repo"**
2. Select your repository
3. Configure:
   - **Service Name**: pocket-tutor-backend
   - **Root Directory**: `backend`
   - **Start Command**: `npm start`
   - **Build Command**: `npm install && npm run build`
4. Add Environment Variables (see section below)
5. Click **"Deploy"**

### Step 3: Get Backend URL

After deployment:
1. Go to Settings → Networking → Public Networking
2. Click **"Generate Domain"**
3. Copy the URL (e.g., `https://pocket-tutor-backend.up.railway.app`)
4. Save this URL for frontend configuration

---

## AI Service Deployment (Railway)

### Step 1: Create AI Service

1. In same Railway project, click **"New"** → **"GitHub Repo"**
2. Select your repository again
3. Configure:
   - **Service Name**: pocket-tutor-ai-service
   - **Root Directory**: `ai-service`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Build Command**: `pip install -r requirements.txt`
4. Add Environment Variables
5. Click **"Deploy"**

### Step 2: Get AI Service URL

1. Go to Settings → Networking → Public Networking
2. Click **"Generate Domain"**
3. Copy the URL (e.g., `https://pocket-tutor-ai.up.railway.app`)
4. Update backend environment variables with this URL

---

## Environment Variables

### Frontend Environment Variables (Vercel)

Add these in Vercel Dashboard → Settings → Environment Variables:

```bash
VITE_SUPABASE_URL=https://[project-ref].supabase.co
VITE_SUPABASE_ANON_KEY=[supabase-anon-key]
```

### Backend Environment Variables (Railway)

Add these in Railway Dashboard → Backend Service → Variables:

```bash
NODE_ENV=production
PORT=3001
FRONTEND_URL=https://pocket-tutor.vercel.app
SUPABASE_URL=https://[project-ref].supabase.co
SUPABASE_SERVICE_KEY=[supabase-service-role-key]
AI_SERVICE_URL=https://pocket-tutor-ai.up.railway.app
JWT_SECRET=[generate-random-string-32-chars]
ALLOWED_ORIGINS=https://pocket-tutor.vercel.app,https://your-custom-domain.com
LOG_LEVEL=info
```

### AI Service Environment Variables (Railway)

Add these in Railway Dashboard → AI Service → Variables:

```bash
OPENAI_API_KEY=[your-openai-api-key]
ANTHROPIC_API_KEY=[your-anthropic-api-key-optional]
SUPABASE_URL=https://[project-ref].supabase.co
SUPABASE_SERVICE_KEY=[supabase-service-role-key]
AI_PROVIDER=openai
ALLOWED_ORIGINS=https://pocket-tutor.vercel.app,https://pocket-tutor-backend.up.railway.app
LOG_LEVEL=info
```

### Generate JWT Secret

Use this command to generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Post-Deployment Verification

### Step 1: Update Cross-Service URLs

1. **Update Frontend to use Production Backend**:
   - In Vercel, update environment variables if needed
   - Frontend uses Supabase directly, but may proxy through backend for AI

2. **Update Backend with AI Service URL**:
   - Verify `AI_SERVICE_URL` in Railway backend variables
   
3. **Update Supabase Auth URLs**:
   - Go to Supabase → Authentication → URL Configuration
   - Add production URLs to allowed redirect URLs

### Step 2: Test Authentication Flow

1. Visit your Vercel URL
2. Click **"Sign Up"**
3. Create test account with valid email
4. Check email for confirmation (if email confirmation enabled)
5. Verify login works
6. Check Supabase Dashboard → Authentication → Users to see new user

### Step 3: Test Teaching Flow

Complete an end-to-end test:

1. **Login** with test account ✅
2. **Enter a topic** (e.g., "Pythagorean Theorem") ✅
3. **Verify AI response** loads ✅
4. **Send follow-up message** ✅
5. **Check database**:
   - Go to Supabase Dashboard → Table Editor
   - Verify `chat_sessions` has new session
   - Verify `chat_messages` has your messages
6. **Test on mobile device** (responsive design) ✅

### Step 4: Check Service Health

Test all health endpoints:

```bash
# Frontend
curl https://pocket-tutor.vercel.app

# Backend
curl https://pocket-tutor-backend.up.railway.app/health

# AI Service
curl https://pocket-tutor-ai.up.railway.app/health
```

All should return 200 OK with health status.

### Step 5: Review Logs

Check for errors in:
- Vercel Dashboard → Deployments → [latest] → Runtime Logs
- Railway Dashboard → Backend Service → Deployments → Logs
- Railway Dashboard → AI Service → Deployments → Logs
- Supabase Dashboard → Database → Logs

---

## Monitoring & Maintenance

### Error Tracking

#### Option 1: Sentry (Recommended)

1. Sign up at [sentry.io](https://sentry.io)
2. Create project for each service
3. Add Sentry SDK to frontend:
```bash
cd frontend
npm install @sentry/react
```

4. Add to `frontend/src/main.tsx`:
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 1.0,
});
```

5. Add to backend and AI service similarly

#### Option 2: Native Platform Logging

- **Vercel**: Built-in runtime logs (7 days retention on free tier)
- **Railway**: Built-in logging with search
- **Supabase**: Database logs and API logs

### Uptime Monitoring

Set up monitoring with:
- **UptimeRobot** (free): https://uptimerobot.com
- **Better Uptime**: https://betteruptime.com
- **Vercel Analytics**: Built-in monitoring

Monitor these URLs:
- Frontend: `https://pocket-tutor.vercel.app`
- Backend: `https://pocket-tutor-backend.up.railway.app/health`
- AI Service: `https://pocket-tutor-ai.up.railway.app/health`

### Database Backups

Supabase Pro includes:
- Daily automatic backups (7 days retention)
- Point-in-time recovery
- Manual backup downloads

Free tier: Export data manually from Dashboard → Database → Backups

### Performance Monitoring

Monitor key metrics:
- **Response times**: Target < 500ms for API calls
- **Database queries**: Optimize slow queries in Supabase Dashboard
- **AI token usage**: Monitor OpenAI usage dashboard
- **Error rates**: Keep below 1%

### Security Checklist

- ✅ All secrets stored as environment variables (not in code)
- ✅ HTTPS enabled on all services (automatic with Vercel/Railway)
- ✅ RLS policies active on all Supabase tables
- ✅ Rate limiting enabled on backend
- ✅ CORS properly configured
- ✅ JWT secrets rotated regularly
- ✅ Dependency updates scheduled monthly
- ✅ API keys have spending limits set

### Scaling Considerations

As you grow:

1. **Database**:
   - Upgrade Supabase plan for more connections
   - Add database indexes for slow queries
   - Consider read replicas for high traffic

2. **Backend/AI Service**:
   - Railway auto-scales based on traffic
   - Monitor CPU/memory usage
   - Consider horizontal scaling for high load

3. **Frontend**:
   - Vercel Edge Network handles CDN automatically
   - Enable Image Optimization
   - Use lazy loading for components

4. **AI Costs**:
   - Monitor OpenAI token usage
   - Implement caching for common queries
   - Consider fine-tuned models for cost reduction

---

## Troubleshooting

### Common Issues

#### Frontend won't load
- Check Vercel build logs for errors
- Verify environment variables are set
- Check browser console for errors
- Verify Supabase URL and keys

#### Authentication fails
- Check Supabase auth settings
- Verify redirect URLs include your domain
- Check email confirmation settings
- Review RLS policies

#### AI responses not working
- Verify OpenAI API key is valid
- Check Railway AI service logs
- Verify backend can reach AI service
- Check CORS configuration

#### Database connection errors
- Verify Supabase service role key
- Check database connection limits
- Review RLS policies
- Check if user is authenticated

### Getting Help

- **Vercel**: https://vercel.com/docs/support
- **Railway**: https://railway.app/help
- **Supabase**: https://supabase.com/docs/guides/support
- **Community**: Discord/GitHub discussions

---

## Deployment Checklist

Use this checklist to ensure all steps are completed:

### Pre-Deployment
- [ ] GitHub repository is up to date
- [ ] All local tests pass
- [ ] Dependencies are up to date
- [ ] Environment variables template updated
- [ ] Database migration tested locally

### Supabase
- [ ] Project created
- [ ] Database migrations run
- [ ] RLS policies enabled
- [ ] Authentication configured
- [ ] API keys saved securely

### Frontend (Vercel)
- [ ] Project deployed
- [ ] Environment variables set
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active
- [ ] Build successful
- [ ] Frontend loads correctly

### Backend (Railway)
- [ ] Service deployed
- [ ] Environment variables set
- [ ] Public domain generated
- [ ] Health endpoint returns 200
- [ ] Logs show no errors

### AI Service (Railway)
- [ ] Service deployed
- [ ] OpenAI API key set
- [ ] Environment variables set
- [ ] Public domain generated
- [ ] Health endpoint returns 200

### Cross-Service Configuration
- [ ] Backend has AI service URL
- [ ] Frontend has Supabase URL
- [ ] CORS configured for all origins
- [ ] All services can communicate

### Testing
- [ ] Sign up works
- [ ] Login works
- [ ] Chat/teaching flow works
- [ ] Messages save to database
- [ ] Mobile responsive
- [ ] No console errors

### Monitoring
- [ ] Error tracking set up
- [ ] Uptime monitoring active
- [ ] Database backups enabled
- [ ] Log aggregation configured

### Documentation
- [ ] Deployment guide reviewed
- [ ] README updated with production URLs
- [ ] Team has access to dashboards
- [ ] Secrets stored in password manager

---

## Success Criteria

Your deployment is successful when:

✅ **Frontend**: Live at public Vercel URL with SSL
✅ **Backend**: Deployed on Railway, health endpoint accessible
✅ **AI Service**: Deployed on Railway, responding to requests
✅ **Database**: Supabase configured with tables and RLS
✅ **Authentication**: Users can sign up and log in
✅ **Teaching Flow**: Complete end-to-end conversation works
✅ **Data Persistence**: Messages saved to database
✅ **Mobile**: App works on mobile devices
✅ **Monitoring**: Error tracking and uptime monitoring active
✅ **Security**: All secrets secured, HTTPS everywhere
✅ **Documentation**: Team knows how to access and manage services

---

## Production URLs

After deployment, document your production URLs:

- **Frontend**: `https://pocket-tutor.vercel.app` (or custom domain)
- **Backend**: `https://pocket-tutor-backend.up.railway.app`
- **AI Service**: `https://pocket-tutor-ai.up.railway.app`
- **Database**: `https://[project-ref].supabase.co`

---

## Next Steps

After successful deployment:

1. **Announce to users**: Share production URL
2. **Set up monitoring alerts**: Get notified of issues
3. **Plan for scaling**: Monitor usage and plan upgrades
4. **Continuous deployment**: Set up automatic deployments from main branch
5. **Feature development**: Deploy new features to staging first

---

**Need help?** Contact the development team or review the troubleshooting section above.

**Last Updated**: January 2025
