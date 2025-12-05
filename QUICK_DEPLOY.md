# Quick Deployment Guide

## 🚀 Quick Start - Deploy in 5 Minutes

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Backend (Choose One)

#### Option A: Railway (Easiest - Free Tier Available)

1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway auto-detects Node.js - click "Deploy"
5. Once deployed, click on the service → Settings → Generate Domain
6. **Copy the URL** (e.g., `https://your-app.railway.app`)

#### Option B: Render (Free Tier Available)

1. Go to [render.com](https://render.com) and sign up
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Settings:
   - **Name**: `stock-broker-backend`
   - **Start Command**: `node server.js`
5. Click "Create Web Service"
6. **Copy the URL** (e.g., `https://your-app.onrender.com`)

### Step 3: Update Backend CORS

After getting your backend URL, update `server.js`:

```javascript
// Replace the allowedOrigins array with:
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ["http://localhost:3000", "https://your-netlify-app.netlify.app"];
```

Or set environment variable in your backend hosting:
- **Railway**: Project → Variables → Add `ALLOWED_ORIGINS` = `http://localhost:3000,https://your-netlify-app.netlify.app`
- **Render**: Environment → Add `ALLOWED_ORIGINS` = `http://localhost:3000,https://your-netlify-app.netlify.app`

### Step 4: Deploy Frontend to Netlify

1. Go to [netlify.com](https://netlify.com) and sign up
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Build settings (auto-detected):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"
6. After deployment, go to:
   - Site settings → Environment variables
   - Add: `VITE_SOCKET_URL` = `https://your-backend.railway.app` (your backend URL)
7. Go to "Deploys" → Trigger deploy → Clear cache and deploy site

### Step 5: Update Backend CORS with Netlify URL

Go back to your backend hosting (Railway/Render) and update the `ALLOWED_ORIGINS` environment variable to include your Netlify URL:

```
http://localhost:3000,https://your-app.netlify.app
```

### Step 6: Test!

Visit your Netlify URL and test the login functionality.

---

## 📝 Important Notes

1. **Backend URL**: Make sure to use HTTPS URLs (not HTTP) for production
2. **Environment Variables**: 
   - Frontend (Netlify): `VITE_SOCKET_URL`
   - Backend (Railway/Render): `ALLOWED_ORIGINS` and `PORT` (auto-set)
3. **CORS**: Both frontend and backend URLs must be in the allowed origins list
4. **WebSockets**: Netlify Functions don't support WebSockets, so you MUST use Railway/Render/Heroku for backend

---

## 🔧 Troubleshooting

### Connection Issues
- Check browser console for errors
- Verify `VITE_SOCKET_URL` is set correctly in Netlify
- Verify `ALLOWED_ORIGINS` includes your Netlify URL

### CORS Errors
- Make sure backend CORS includes your Netlify domain
- Check environment variables are set correctly

### Build Fails
- Check Node version (should be 18+)
- Verify all dependencies are in package.json
- Check build logs in Netlify dashboard

---

## 📦 File Structure for Deployment

```
your-repo/
├── src/                    # Frontend React code
├── server.js              # Backend server
├── package.json          # Dependencies
├── vite.config.js        # Vite config
├── netlify.toml          # Netlify config
├── railway.json          # Railway config (optional)
├── render.yaml           # Render config (optional)
├── Procfile              # Heroku config (optional)
└── .gitignore           # Git ignore rules
```

---

## 🎯 Quick Commands Reference

```bash
# Local development
npm install              # Install dependencies
npm run dev             # Start frontend dev server
npm run server          # Start backend server (in another terminal)

# Production build
npm run build           # Build frontend for production

# Git commands
git add .
git commit -m "message"
git push origin main
```

---

## ✅ Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed (Railway/Render)
- [ ] Backend URL copied
- [ ] Frontend deployed to Netlify
- [ ] Environment variable `VITE_SOCKET_URL` set in Netlify
- [ ] Environment variable `ALLOWED_ORIGINS` set in backend
- [ ] CORS updated with Netlify URL
- [ ] Tested login functionality
- [ ] Tested stock subscriptions
- [ ] Tested real-time updates

---

**Need help?** Check the detailed `DEPLOYMENT.md` file for more information.

