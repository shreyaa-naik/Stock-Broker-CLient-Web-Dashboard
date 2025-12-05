# Deployment Guide

This guide covers deploying the Stock Broker Dashboard to GitHub and Netlify.

## Architecture

- **Frontend**: React app deployed to Netlify
- **Backend**: Node.js/Express/Socket.io server (needs WebSocket support)

## Prerequisites

- GitHub account
- Netlify account
- Backend hosting service (Railway, Render, or Heroku) - Netlify Functions don't support WebSockets

---

## Step 1: Push to GitHub

### 1.1 Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Stock Broker Dashboard"
```

### 1.2 Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Don't initialize with README, .gitignore, or license
3. Copy the repository URL

### 1.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend (Choose One Option)

### Option A: Railway (Recommended - Easy & Free)

1. Go to [Railway](https://railway.app)
2. Sign up/login with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will auto-detect Node.js
6. Set the start command: `node server.js`
7. Add environment variable if needed (optional)
8. Railway will provide a URL like: `https://your-app.railway.app`
9. **Copy this URL** - you'll need it for the frontend

### Option B: Render

1. Go to [Render](https://render.com)
2. Sign up/login
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Settings:
   - **Name**: stock-broker-backend
   - **Environment**: Node
   - **Build Command**: (leave empty or `npm install`)
   - **Start Command**: `node server.js`
   - **Plan**: Free
6. Click "Create Web Service"
7. Render will provide a URL like: `https://your-app.onrender.com`
8. **Copy this URL** - you'll need it for the frontend

### Option C: Heroku

1. Install Heroku CLI: `npm install -g heroku`
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Deploy: `git push heroku main`
5. Get URL: `heroku info` (or check dashboard)
6. **Copy this URL** - you'll need it for the frontend

---

## Step 3: Update Frontend for Production

### 3.1 Create Environment File

Create `.env` and `.env.production` files:

```bash
# .env (for local development)
VITE_SOCKET_URL=http://localhost:3001

# .env.production (for production)
VITE_SOCKET_URL=https://your-backend-url.railway.app
```

### 3.2 Update App.jsx to Use Environment Variable

The frontend code will automatically use `import.meta.env.VITE_SOCKET_URL` if configured.

---

## Step 4: Deploy Frontend to Netlify

### Option A: Deploy via Netlify Dashboard (Recommended)

1. Go to [Netlify](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"
7. After deployment, go to "Site settings" → "Environment variables"
8. Add: `VITE_SOCKET_URL` = `https://your-backend-url.railway.app`
9. Trigger a new deployment

### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

---

## Step 5: Update Backend CORS Settings

Update `server.js` to allow your Netlify domain:

```javascript
const io = new Server(httpServer, {
  cors: {
    origin: [
      "http://localhost:3000",
      "https://your-netlify-app.netlify.app"
    ],
    methods: ["GET", "POST"]
  }
});
```

---

## Step 6: Test Deployment

1. Visit your Netlify URL
2. Try logging in
3. Check browser console for any errors
4. Verify WebSocket connection works

---

## Troubleshooting

### CORS Errors
- Make sure backend CORS includes your Netlify URL
- Check environment variables are set correctly

### WebSocket Connection Failed
- Verify backend URL is correct
- Check backend is running and accessible
- Ensure backend service supports WebSockets (Railway/Render do, Netlify Functions don't)

### Build Errors
- Check Node version compatibility
- Verify all dependencies are in package.json
- Check build logs in Netlify dashboard

---

## Quick Reference

- **Frontend URL**: `https://your-app.netlify.app`
- **Backend URL**: `https://your-backend.railway.app` (or Render/Heroku)
- **GitHub Repo**: `https://github.com/YOUR_USERNAME/YOUR_REPO`

