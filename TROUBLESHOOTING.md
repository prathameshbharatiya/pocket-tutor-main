# 🔧 Pocket Tutor Troubleshooting Guide

Common issues and their solutions for production deployment.

## Table of Contents
- [Frontend Issues](#frontend-issues)
- [Backend Issues](#backend-issues)
- [AI Service Issues](#ai-service-issues)
- [Database Issues](#database-issues)
- [Authentication Issues](#authentication-issues)
- [Performance Issues](#performance-issues)
- [Network & CORS Issues](#network--cors-issues)

---

## Frontend Issues

### ❌ Frontend Build Fails on Vercel

**Symptoms:**
- Build fails with error messages
- Deployment shows "Failed" status
- Cannot access site

**Common Causes & Solutions:**

1. **Missing Environment Variables**
   ```
   Error: Missing VITE_SUPABASE_URL
   ```
   **Solution:**
   - Go to Vercel → Settings → Environment Variables
   - Add required variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   - Redeploy

2. **TypeScript Errors**
   ```
   Error: Type 'X' is not assignable to type 'Y'
   ```
   **Solution:**
   ```bash
   cd frontend
   npm run type-check
   # Fix any type errors
   git commit and push
   ```

3. **Build Command Not Found**
   ```
   Error: Command "build" not found
   ```
   **Solution:**
   - Verify `frontend/package.json` has build script
   - Check Vercel build settings:
     - Root Directory: `frontend`
     - Build Command: `npm run build`
     - Output Directory: `dist`

### ❌ Frontend Loads but Shows Blank Page

**Symptoms:**
- URL loads but page is white/blank
- Browser console shows errors

**Solutions:**

1. **Check Browser Console**
   ```
   Press F12 → Console tab
   ```
   Look for errors like:
   - Module not found
   - Failed to fetch
   - CORS errors
   - Missing environment variables

2. **Verify Environment Variables**
   ```javascript
   // In browser console, check:
   console.log(import.meta.env.VITE_SUPABASE_URL)
   // Should show your Supabase URL, not undefined
   ```

3. **Clear Browser Cache**
   ```
   Ctrl+Shift+Delete → Clear cache
   Or try incognito mode
   ```

### ❌ 404 on Page Refresh

**Symptoms:**
- Home page loads fine
- Navigating within app works
- Refreshing any page except home shows 404

**Solution:**
This is a SPA routing issue. Verify `vercel.json` has:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## Backend Issues

### ❌ Backend Health Check Fails

**Symptoms:**
```bash
curl https://your-backend.railway.app/health
# Returns: Connection refused or 502
```

**Solutions:**

1. **Check Railway Logs**
   ```
   Railway Dashboard → Backend Service → Deployments → View Logs
   ```
   Look for:
   - Port binding errors
   - Missing dependencies
   - Environment variable errors
   - Database connection failures

2. **Verify Environment Variables**
   Required variables:
   - `PORT` (usually 3001, but Railway may override)
   - `NODE_ENV=production`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY`
   - `AI_SERVICE_URL`
   - `JWT_SECRET`
   - `FRONTEND_URL`
   - `ALLOWED_ORIGINS`

3. **Check Port Configuration**
   Railway assigns port dynamically. Ensure `backend/src/server.ts` uses:
   ```typescript
   const PORT = process.env.PORT || 3001;
   ```

4. **Verify Build Completed**
   ```
   Railway logs should show:
   - npm install completed
   - npm run build completed
   - Server started on port XXX
   ```

### ❌ Backend Returns 500 Errors

**Symptoms:**
- Health endpoint works
- API endpoints return 500

**Solutions:**

1. **Check Error Logs**
   Look for specific error messages in Railway logs

2. **Common Errors:**

   **Database Connection Error:**
   ```
   Error: Invalid Supabase credentials
   ```
   Solution: Verify `SUPABASE_SERVICE_KEY` is correct (not anon key!)

   **AI Service Unreachable:**
   ```
   Error: AI service unavailable
   ```
   Solution: Verify `AI_SERVICE_URL` is correct and AI service is running

   **CORS Error:**
   ```
   Error: CORS policy blocked
   ```
   Solution: Add frontend URL to `ALLOWED_ORIGINS`

---

## AI Service Issues

### ❌ AI Service Won't Start

**Symptoms:**
- Railway deployment fails
- Logs show Python errors
- Health endpoint unreachable

**Solutions:**

1. **Check Python Version**
   Railway uses Python 3.9+ by default. Verify `requirements.txt` is compatible.

2. **Missing Dependencies**
   ```
   Error: No module named 'X'
   ```
   Solution: Add to `ai-service/requirements.txt` and redeploy

3. **Port Binding**
   Ensure `ai-service/app/main.py` or start command uses:
   ```python
   # In Procfile or railway.json:
   uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```

4. **Check Procfile**
   Verify `ai-service/Procfile` exists and contains:
   ```
   web: uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```

### ❌ AI Responses Not Working

**Symptoms:**
- AI service health check passes
- Chat requests timeout or error
- No AI responses in frontend

**Solutions:**

1. **Verify OpenAI API Key**
   ```bash
   # In Railway → AI Service → Variables
   OPENAI_API_KEY should start with "sk-"
   ```
   
   Test it:
   ```bash
   curl https://api.openai.com/v1/models \
     -H "Authorization: Bearer YOUR_API_KEY"
   ```

2. **Check OpenAI Quota**
   - Go to https://platform.openai.com/usage
   - Verify you have remaining quota
   - Check for spending limits

3. **API Rate Limiting**
   ```
   Error: Rate limit exceeded
   ```
   Solution: 
   - Implement request queuing
   - Upgrade OpenAI plan
   - Add retry logic

4. **Request Timeout**
   ```
   Error: Request timeout
   ```
   Solution: Increase timeout in FastAPI or use streaming responses

---

## Database Issues

### ❌ Database Connection Fails

**Symptoms:**
```
Error: Could not connect to database
Error: Invalid API key
```

**Solutions:**

1. **Verify Supabase Credentials**
   - Go to Supabase Dashboard → Settings → API
   - Confirm Project URL is correct
   - Confirm Service Role Key is being used (not Anon Key) for backend

2. **Check Database Status**
   - Supabase Dashboard → Database
   - Verify project is "Active" (not paused)
   - Free tier pauses after 7 days inactivity - wake it up

3. **RLS Policies**
   If authenticated users can't read/write:
   ```sql
   -- Check policies in Supabase Dashboard → Database → Policies
   -- Ensure policies allow authenticated users
   ```

### ❌ Migrations Not Applied

**Symptoms:**
- Tables don't exist
- Schema is outdated
- Database errors about missing columns

**Solutions:**

1. **Run Migrations Manually**
   ```bash
   cd /home/engine/project
   supabase link --project-ref YOUR_REF
   supabase db push
   ```

2. **Verify Migration Status**
   ```bash
   supabase migration list
   ```

3. **Manual Migration (if CLI fails)**
   - Go to Supabase Dashboard → SQL Editor
   - Copy contents of `supabase/migrations/001_initial_schema.sql`
   - Paste and run

### ❌ RLS Policy Blocking Queries

**Symptoms:**
```
Error: new row violates row-level security policy
```

**Solutions:**

1. **Check User Authentication**
   ```javascript
   // In browser console:
   const { data: { user } } = await supabase.auth.getUser()
   console.log(user) // Should show user object, not null
   ```

2. **Review Policies**
   - Supabase Dashboard → Database → Policies
   - Verify policies allow the operation for authenticated users
   - Test with RLS disabled (temporarily):
   ```sql
   ALTER TABLE table_name DISABLE ROW LEVEL SECURITY;
   ```
   ⚠️ Re-enable after testing!

3. **Check User ID Matching**
   Policies often check `auth.uid() = user_id`
   Verify the user_id in database matches authenticated user

---

## Authentication Issues

### ❌ Cannot Sign Up

**Symptoms:**
- Sign up form submits but returns error
- No confirmation email received
- User not created

**Solutions:**

1. **Check Supabase Auth Settings**
   - Supabase Dashboard → Authentication → Settings
   - Verify email provider is enabled
   - Check if email confirmation is required

2. **Email Confirmation Required**
   If enabled, users must click email link before logging in.
   
   **Disable for testing:**
   - Authentication → Settings → Email Auth
   - Uncheck "Enable email confirmations"

3. **Redirect URL Issues**
   ```
   Error: Invalid redirect URL
   ```
   Solution:
   - Authentication → URL Configuration
   - Add your frontend URL to Redirect URLs:
     - `https://your-app.vercel.app/**`

4. **Password Requirements**
   Default: minimum 6 characters
   Check if password meets requirements

### ❌ Cannot Log In

**Symptoms:**
- User exists but login fails
- "Invalid credentials" error

**Solutions:**

1. **Email Not Confirmed**
   - Check Supabase Dashboard → Authentication → Users
   - Look for "Email confirmed" status
   - Manually confirm if needed

2. **Incorrect Password**
   Reset password:
   ```javascript
   await supabase.auth.resetPasswordForEmail('user@example.com')
   ```

3. **Check Auth State**
   ```javascript
   const { data } = await supabase.auth.getSession()
   console.log(data.session) // Should be null if not logged in
   ```

### ❌ Session Not Persisting

**Symptoms:**
- User logs in successfully
- Page refresh logs user out
- Session doesn't persist

**Solutions:**

1. **Check Supabase Client Configuration**
   ```typescript
   // frontend/src/services/authService.ts
   const supabase = createClient(url, key, {
     auth: {
       persistSession: true,
       autoRefreshToken: true,
     }
   })
   ```

2. **Browser Storage**
   - Check browser allows localStorage
   - Try incognito mode
   - Clear browser data and try again

3. **CORS Issues**
   Verify Supabase can set cookies/storage from your domain

---

## Performance Issues

### ❌ Slow Page Load

**Symptoms:**
- Frontend takes > 3 seconds to load
- Slow time to interactive

**Solutions:**

1. **Check Vercel Analytics**
   - Vercel Dashboard → Analytics
   - Identify slow resources

2. **Optimize Bundle Size**
   ```bash
   cd frontend
   npm run build
   # Check dist/ folder size - should be < 1MB
   ```

3. **Enable Vercel Edge Functions**
   - Automatic with Vercel deployment
   - Verify CDN is being used

4. **Lazy Load Components**
   ```typescript
   const HeavyComponent = lazy(() => import('./HeavyComponent'))
   ```

### ❌ Slow API Responses

**Symptoms:**
- API calls take > 2 seconds
- Timeout errors

**Solutions:**

1. **Check Database Queries**
   - Supabase Dashboard → Database → Query Performance
   - Add indexes for slow queries:
   ```sql
   CREATE INDEX idx_name ON table_name(column_name);
   ```

2. **AI Service Slow**
   - OpenAI responses can take 2-5 seconds
   - Show loading state to users
   - Consider streaming responses

3. **Railway Region**
   - Ensure Railway region is close to users
   - Consider multi-region deployment for global users

### ❌ High OpenAI Costs

**Symptoms:**
- OpenAI bill is unexpectedly high

**Solutions:**

1. **Set Spending Limits**
   - OpenAI Dashboard → Settings → Billing
   - Set hard limit (e.g., $50/month)

2. **Optimize Token Usage**
   ```python
   # Reduce max_tokens
   response = openai_client.chat.completions.create(
       model="gpt-3.5-turbo",
       max_tokens=300,  # Instead of 500
       ...
   )
   ```

3. **Cache Common Responses**
   - Store frequent questions/answers
   - Return cached responses

4. **Use GPT-3.5 Instead of GPT-4**
   - GPT-3.5-turbo: $0.002/1K tokens
   - GPT-4: $0.03/1K tokens (15x more expensive)

---

## Network & CORS Issues

### ❌ CORS Errors in Browser

**Symptoms:**
```
Access to fetch at 'X' from origin 'Y' has been blocked by CORS policy
```

**Solutions:**

1. **Backend CORS Configuration**
   Verify `backend/src/server.ts` has:
   ```typescript
   app.use(cors({
     origin: process.env.FRONTEND_URL || 'http://localhost:3000',
     credentials: true,
   }))
   ```

2. **Update ALLOWED_ORIGINS**
   ```bash
   # In Railway → Backend Service → Variables
   ALLOWED_ORIGINS=https://your-app.vercel.app
   
   # In Railway → AI Service → Variables
   ALLOWED_ORIGINS=https://your-app.vercel.app,https://your-backend.railway.app
   ```

3. **Multiple Origins**
   ```typescript
   app.use(cors({
     origin: process.env.ALLOWED_ORIGINS.split(','),
     credentials: true,
   }))
   ```

### ❌ Failed to Fetch

**Symptoms:**
```
TypeError: Failed to fetch
Network request failed
```

**Solutions:**

1. **Check Service Is Running**
   ```bash
   curl https://your-service-url.com/health
   ```

2. **Verify HTTPS**
   - All services must use HTTPS in production
   - Mixed content (HTTP + HTTPS) will be blocked

3. **Check Firewall/Network**
   - Corporate firewall blocking?
   - Try from different network
   - Test from mobile data

4. **Service Down**
   - Check Railway/Vercel status page
   - Check service logs for crashes
   - Verify deployment succeeded

---

## Quick Diagnosis Commands

Run these to quickly check service health:

```bash
# Test all services
./scripts/verify-deployment.sh

# Test individual services
curl -I https://your-frontend.vercel.app
curl https://your-backend.railway.app/health
curl https://your-ai-service.railway.app/health

# Test with verbose output
curl -v https://your-service.com

# Check SSL certificate
openssl s_client -connect your-domain.com:443

# Check DNS
nslookup your-domain.com

# Test from different location
curl -H "Origin: https://your-frontend.com" \
     -H "Access-Control-Request-Method: POST" \
     -X OPTIONS \
     https://your-backend.com/api/endpoint
```

---

## Getting More Help

### Check Logs

**Vercel:**
```
Dashboard → Deployments → [Latest] → Runtime Logs
```

**Railway:**
```
Dashboard → Service → Deployments → View Logs
```

**Supabase:**
```
Dashboard → Database → Logs
Dashboard → API → Logs
```

### Platform Status Pages

- Vercel: https://www.vercel-status.com/
- Railway: https://status.railway.app/
- Supabase: https://status.supabase.com/
- OpenAI: https://status.openai.com/

### Support Resources

- **Vercel**: https://vercel.com/support
- **Railway**: https://railway.app/help
- **Supabase**: https://supabase.com/docs
- **OpenAI**: https://help.openai.com/

### Community

- Vercel Discord: https://vercel.com/discord
- Railway Discord: https://discord.gg/railway
- Supabase Discord: https://discord.supabase.com/

---

## Emergency Checklist

If everything is broken:

1. [ ] Check platform status pages (service outage?)
2. [ ] Review recent code changes (rollback if needed)
3. [ ] Check all environment variables are set
4. [ ] Verify services are deployed and running
5. [ ] Check logs for error messages
6. [ ] Test with curl/Postman (bypass frontend)
7. [ ] Try in incognito mode (bypass cache)
8. [ ] Check database is active (not paused)
9. [ ] Verify API keys are valid
10. [ ] Ask for help on Discord/support

---

**Last Updated**: January 2025

**Found a solution not listed here?** Please add it to help others!
