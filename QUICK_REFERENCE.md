# 🚀 Pocket Tutor - Quick Reference Card

## One-Page Deployment Guide

### 📋 Prerequisites
```bash
✅ GitHub, Vercel, Railway, Supabase, OpenAI accounts
✅ Node.js 18+, Python 3.9+, Git installed
```

### ⚡ Deployment Steps (45 min)

#### 1️⃣ Supabase (15 min)
```
1. Create project at supabase.com
2. supabase link --project-ref YOUR_REF
3. supabase db push
4. Copy Project URL + Anon Key + Service Key
```

#### 2️⃣ AI Service → Railway (10 min)
```
1. railway.app → New Project → GitHub Repo
2. Root Directory: ai-service
3. Add Variables:
   OPENAI_API_KEY=sk-...
   AI_PROVIDER=openai
   SUPABASE_URL=https://xxx.supabase.co
   SUPABASE_SERVICE_KEY=eyJ...
   ALLOWED_ORIGINS=http://localhost:3000
4. Deploy → Get URL
```

#### 3️⃣ Backend → Railway (10 min)
```
1. Same project → New Service → GitHub Repo
2. Root Directory: backend
3. Add Variables:
   NODE_ENV=production
   FRONTEND_URL=http://localhost:3000
   SUPABASE_URL=https://xxx.supabase.co
   SUPABASE_SERVICE_KEY=eyJ...
   AI_SERVICE_URL=https://ai.railway.app
   JWT_SECRET=[32-random-chars]
   ALLOWED_ORIGINS=http://localhost:3000
4. Deploy → Get URL
```

#### 4️⃣ Frontend → Vercel (5 min)
```
1. vercel.com/new → Import GitHub Repo
2. Root Directory: frontend
3. Build: npm run build
4. Output: dist
5. Add Variables:
   VITE_SUPABASE_URL=https://xxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
6. Deploy → Get URL
```

#### 5️⃣ Connect Services (5 min)
```
1. Update Backend FRONTEND_URL to Vercel URL
2. Update Backend ALLOWED_ORIGINS to Vercel URL
3. Update AI ALLOWED_ORIGINS to Vercel + Backend URLs
4. Update Supabase Auth redirect URLs to Vercel URL
5. Redeploy backend + AI service
```

### 🔧 Helper Commands
```bash
# Generate JWT secret
node scripts/generate-jwt-secret.js

# Check prerequisites
./scripts/deploy.sh

# Verify deployment
./scripts/verify-deployment.sh
```

### 📊 URLs to Save
```
Frontend:    https://__________.vercel.app
Backend:     https://__________.railway.app
AI Service:  https://__________.railway.app
Database:    https://__________.supabase.co
```

### 🧪 Testing Checklist
```
□ Sign up new user
□ Log in
□ Start chat
□ AI responds
□ Messages save
□ Mobile works
□ No console errors
```

### 💰 Cost
```
Starting:  $30-70/month
Scaling:   $275-605/month
```

### 📚 Detailed Guides
```
START_HERE.md           - Overview
QUICKSTART_DEPLOY.md    - Step-by-step
DEPLOYMENT.md           - Comprehensive
TROUBLESHOOTING.md      - Issues & fixes
```

### 🆘 Quick Fixes

**Frontend won't load**
```
- Check Vercel logs
- Verify environment variables
- Check browser console
```

**Backend 502 error**
```
- Check Railway logs
- Verify environment variables
- Test: curl https://backend-url/health
```

**AI not responding**
```
- Verify OPENAI_API_KEY
- Check Railway AI service logs
- Test: curl https://ai-url/health
```

**Auth not working**
```
- Check Supabase redirect URLs
- Verify VITE_SUPABASE_ANON_KEY
- Check browser console for errors
```

### 📞 Support
```
Vercel:   vercel.com/support
Railway:  railway.app/help
Supabase: supabase.com/docs
```

### ⏱️ Deployment Timeline
```
Prerequisites:   5 min
Supabase:       15 min
AI Service:     10 min
Backend:        10 min
Frontend:        5 min
Integration:     5 min
─────────────────────
Total:          50 min
```

---

**Full Documentation**: See `START_HERE.md`  
**Fast Track**: See `QUICKSTART_DEPLOY.md`  
**Need Help**: See `TROUBLESHOOTING.md`

🎉 **Ready to deploy!**
