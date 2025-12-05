# Stock Broker Client Web Dashboard

A beautiful, animated real-time stock broker dashboard with multi-user support.

## Features

- 🔐 **Email-based Authentication** - Simple login with email validation
- 📈 **Real-time Stock Updates** - Live price updates without page refresh
- 🎯 **Stock Subscription** - Subscribe/unsubscribe to supported stocks
- 👥 **Multi-user Support** - Multiple users can track different stocks simultaneously
- 🎨 **Beautiful UI** - Modern, animated interface with gradient designs
- ⚡ **Real-time Updates** - Simulated real-time price updates using React state

## Supported Stocks

- GOOG (Google)
- TSLA (Tesla)
- AMZN (Amazon)
- META (Meta)
- NVDA (NVIDIA)

## Tech Stack

- **Frontend**: React, HTML, CSS, JavaScript
- **State Management**: React Hooks + localStorage
- **Build Tool**: Vite
- **Deployment**: Netlify (static hosting)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

**That's it!** No backend server needed - everything runs in the browser.

## Usage

1. **Login**: Enter any valid email address to login
2. **Subscribe**: Click on stock buttons to subscribe to stocks
3. **Monitor**: Watch real-time price updates on your dashboard
4. **Multi-user**: Open multiple browser windows/tabs with different emails to test multi-user functionality

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Login.jsx          # Login component
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   ├── StockCard.jsx      # Individual stock card
│   │   └── StockSelector.jsx  # Stock subscription selector
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── src/utils/
│   ├── stockService.js        # Stock price simulation logic
│   └── userService.js         # User data management
├── package.json
└── vite.config.js
```

## Notes

- Stock prices are generated randomly (not real market data)
- Prices update every second
- User sessions are stored in localStorage
- Each user can have different stock subscriptions

## Deployment

This is a **frontend-only** application that can be easily deployed to Netlify!

### Quick Deploy to Netlify:

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com) and sign up
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Build settings (auto-detected):
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

That's it! No backend, no environment variables, no configuration needed. 🚀

