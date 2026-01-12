# 🚀 Pocket Tutor - Quick Deploy Guide

Get Pocket Tutor live in production in under 1 hour!

## Prerequisites (5 minutes)

✅ GitHub repository with this code
✅ Accounts created at:
- [Vercel](https://vercel.com/signup) (Frontend hosting)
- [Railway](https://railway.app/signup) (Backend hosting)
- [Supabase](https://supabase.com/dashboard) (Database)
- [OpenAI](https://platform.openai.com/signup) (AI API)

## Step 1: Supabase Database (15 min)

### 1.1 Create Project
```
1. Go to: https://app.supabase.com
2. Click "New Project"
3. Fill in:
   - Name: pocket-tutor-prod
   - Database Password: (generate & save!)
   - Region: (closest to your users)
4. Click "Create new project"
5. Wait ~2 minutes for setup
```

### 1.2 Run Migration
```bash
# Install Supabase CLI
npm install -g supabase

# Link to your project
cd /home/engine/project
supabase link --project-ref YOUR_PROJECT_REF

# Run migration
supabase db push
```

### 1.3 Get API Keys
```
1. Go to: Settings → API
2. Copy these values:
   - Project URL: https://xxxxx.supabase.co
   - anon public key: eyJhbG...
   - service_role key: eyJhbG... (keep secret!)
```

### 1.4 Configure Auth
```
1. Go to: Authentication → Providers
2. Enable "Email" provider
3. Under URL Configuration:
   - Site URL: http://localhost:3000 (update later)
   - Redirect URLs: http://localhost:3000/**
```

✅ Supabase setup complete!

---

## Step 2: AI Service to Railway (10 min)

### 2.1 Create Project
```
1. Go to: https://railway.app/new
2. Click "Deploy from GitHub repo"
3. Select your repository
4. Railway will create a project
```

### 2.2 Configure AI Service
```
1. In Railway dashboard, click "New" → "Service"
2. Select "From GitHub Repo"
3. Choose your repo
4. Configure:
   - Service Name: pocket-tutor-ai
   - Root Directory: ai-service
   - Start Command: (leave empty, uses Procfile)
```

### 2.3 Add Environment Variables
```
Click "Variables" tab and add:

OPENAI_API_KEY=sk-proj-...your-key-here
AI_PROVIDER=openai
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbG...your-service-key
ALLOWED_ORIGINS=http://localhost:3000
LOG_LEVEL=info
```

### 2.4 Deploy & Get URL
```
1. Click "Deploy"
2. Wait 2-3 minutes for build
3. Go to "Settings" → "Networking"
4. Click "Generate Domain"
5. Copy URL: https://pocket-tutor-ai.up.railway.app
```

### 2.5 Test Health
```bash
curl https://pocket-tutor-ai.up.railway.app/health
# Should return: {"status":"healthy",...}
```

✅ AI Service deployed!

---

## Step 3: Backend to Railway (10 min)

### 3.1 Add Backend Service
```
1. In same Railway project, click "New" → "Service"
2. Select "From GitHub Repo"
3. Choose your repo again
4. Configure:
   - Service Name: pocket-tutor-backend
   - Root Directory: backend
   - Start Command: (leave empty, uses Procfile)
```

### 3.2 Add Environment Variables
```
NODE_ENV=production
PORT=3001
FRONTEND_URL=http://localhost:3000
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbG...your-service-key
AI_SERVICE_URL=https://pocket-tutor-ai.up.railway.app
JWT_SECRET=<generate-random-32-chars>
ALLOWED_ORIGINS=http://localhost:3000
LOG_LEVEL=info
```

💡 **Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3.3 Deploy & Get URL
```
1. Click "Deploy"
2. Wait 2-3 minutes
3. Generate domain
4. Copy URL: https://pocket-tutor-backend.up.railway.app
```

### 3.4 Test Health
```bash
curl https://pocket-tutor-backend.up.railway.app/health
# Should return: {"status":"ok",...}
```

✅ Backend deployed!

---

## Step 4: Frontend to Vercel (5 min)

### 4.1 Create Project
```
1. Go to: https://vercel.com/new
2. Import your GitHub repository
3. Vercel auto-detects settings
```

### 4.2 Configure Build
```
Framework Preset: Vite
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Install Command: npm install
Node Version: 18.x
```

### 4.3 Add Environment Variables
```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbG...your-anon-key
```

### 4.4 Deploy
```
1. Click "Deploy"
2. Wait 2-3 minutes
3. Get URL: https://pocket-tutor-xxxxx.vercel.app
```

✅ Frontend deployed!

---

## Step 5: Connect Everything (5 min)

### 5.1 Update Backend Environment
```
In Railway → Backend Service → Variables:

FRONTEND_URL=https://pocket-tutor-xxxxx.vercel.app
ALLOWED_ORIGINS=https://pocket-tutor-xxxxx.vercel.app
```

### 5.2 Update AI Service Environment
```
In Railway → AI Service → Variables:

ALLOWED_ORIGINS=https://pocket-tutor-xxxxx.vercel.app,https://pocket-tutor-backend.up.railway.app
```

### 5.3 Update Supabase Auth
```
In Supabase → Authentication → URL Configuration:

Site URL: https://pocket-tutor-xxxxx.vercel.app
Redirect URLs:
  - https://pocket-tutor-xxxxx.vercel.app/**
  - http://localhost:3000/**
```

### 5.4 Redeploy Services
```
Railway will auto-redeploy when env vars change
Wait ~1 minute for both services to restart
```

✅ All services connected!

---

## Step 6: Test Everything (10 min)

### 6.1 Visit Your Site
```
Open: https://pocket-tutor-xxxxx.vercel.app
```

### 6.2 Test Sign Up
```
1. Click "Sign Up"
2. Enter email & password
3. Create account
4. Check email for confirmation (if enabled)
```

### 6.3 Test Teaching Flow
```
1. Log in
2. Start new conversation
3. Type: "Teach me about photosynthesis"
4. Verify AI responds
5. Ask follow-up question
6. Check conversation saves
```

### 6.4 Verify Database
```
1. Go to Supabase → Table Editor
2. Check tables:
   - users (should have your account)
   - chat_sessions (should have your session)
   - chat_messages (should have your messages)
```

### 6.5 Test Mobile
```
1. Open site on phone
2. Verify responsive design
3. Test all features work
```

✅ **If all tests pass, you're LIVE! 🎉**

---

## 🎯 Your Production URLs

Save these for reference:

| Service | URL |
|---------|-----|
| **Frontend** | https://pocket-tutor-xxxxx.vercel.app |
| **Backend** | https://pocket-tutor-backend.up.railway.app |
| **AI Service** | https://pocket-tutor-ai.up.railway.app |
| **Database** | https://xxxxx.supabase.co |

### Admin Dashboards

- **Vercel**: https://vercel.com/dashboard
- **Railway**: https://railway.app/dashboard
- **Supabase**: https://app.supabase.com
- **OpenAI Usage**: https://platform.openai.com/usage

---

## 🚨 Troubleshooting

### Frontend not loading?
```bash
# Check Vercel logs
# Verify env vars are set
# Check browser console
```

### AI not responding?
```bash
# Test AI service:
curl https://your-ai-service.up.railway.app/health

# Check OpenAI API key is valid
# Review Railway logs
```

### Can't sign up?
```bash
# Verify Supabase redirect URLs
# Check email confirmation settings
# Review Supabase auth logs
```

### Database errors?
```bash
# Verify migration ran successfully
# Check RLS policies
# Review Supabase logs
```

---

## 📈 Next Steps

After deployment:

1. **Set up monitoring**
   - UptimeRobot for uptime alerts
   - Sentry for error tracking

2. **Custom domain** (optional)
   - Add in Vercel → Settings → Domains
   - Update Supabase redirect URLs

3. **Optimize costs**
   - Monitor OpenAI usage
   - Review Railway metrics
   - Optimize database queries

4. **Marketing**
   - Share your URL
   - Gather user feedback
   - Iterate on features

---

## 💡 Pro Tips

### Cost Optimization
- Start with GPT-3.5-turbo (cheapest)
- Cache common AI responses
- Set OpenAI spending limits

### Performance
- Enable Vercel Edge Functions
- Add database indexes
- Use Railway metrics to optimize

### Security
- Rotate secrets quarterly
- Review access logs weekly
- Keep dependencies updated

### Monitoring
- Set up uptime alerts immediately
- Monitor error rates daily
- Track API costs weekly

---

## ✅ Deployment Checklist

Use this to verify everything:

- [ ] Supabase project created
- [ ] Database migration run
- [ ] Supabase API keys saved
- [ ] Railway AI service deployed
- [ ] Railway backend deployed
- [ ] Vercel frontend deployed
- [ ] All environment variables set
- [ ] Services can communicate
- [ ] Sign up works
- [ ] Login works
- [ ] Teaching flow works
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Production URLs documented
- [ ] Monitoring set up

---

## 🎉 Congratulations!

Your Pocket Tutor app is now LIVE in production!

**Share your URL and start helping students learn!**

For detailed documentation, see: **DEPLOYMENT.md**

For production checklist, see: **PRODUCTION_READY.md**

---

**Deployment Time**: ~45 minutes
**Difficulty**: Beginner-friendly
**Cost**: ~$30-70/month starting

**Need help?** Check DEPLOYMENT.md for detailed troubleshooting.
