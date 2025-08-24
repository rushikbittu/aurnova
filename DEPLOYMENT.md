# 🚀 Vercel Deployment Guide

## Quick Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via GitHub

1. **Push your code to GitHub**
2. **Go to [vercel.com](https://vercel.com)**
3. **Click "New Project"**
4. **Import your GitHub repository**
5. **Configure environment variables**

## 🔧 Environment Variables Setup

In your Vercel project settings, add these environment variables:

```
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret_key
NODE_ENV=production
MAX_FILE_SIZE=5242880
```

## 📁 Project Structure for Vercel

```
arunova/
├── server.js              # Main server (API routes)
├── vercel.json           # Vercel configuration
├── package.json          # Dependencies
├── .env                  # Local environment (don't commit)
├── client/               # React frontend
│   ├── src/             # React source code
│   ├── package.json     # Frontend dependencies
│   └── dist/            # Built frontend (generated)
└── routes/               # API route handlers
```

## 🔄 How It Works

1. **Vercel builds your React app** → `client/dist/`
2. **Vercel deploys your Node.js API** → `/api/*` routes
3. **Static files are served** → React app from `client/dist/`
4. **API calls go to** → Your serverless functions

## ✅ Benefits of This Setup

- **Single deployment** - No need for separate backend hosting
- **Serverless** - Scales automatically
- **Global CDN** - Fast worldwide access
- **Free tier** - Generous free hosting
- **Easy updates** - Just push to GitHub

## 🧪 Testing Your Deployment

1. **Health Check**: Visit `/api/health`
2. **Frontend**: Visit your Vercel URL
3. **API**: Test `/api/auth/login` endpoint

## 🚨 Important Notes

- **Environment variables** must be set in Vercel dashboard
- **Supabase project** must be created and configured
- **Database schema** must be run in Supabase
- **Storage bucket** must be created for file uploads

## 🔍 Troubleshooting

### Common Issues:

1. **"supabaseUrl is required"**
   - Check environment variables in Vercel
   - Ensure SUPABASE_URL is set correctly

2. **Build fails**
   - Check client dependencies are installed
   - Ensure Node.js version compatibility

3. **API routes not working**
   - Check vercel.json configuration
   - Ensure routes are properly defined

### Debug Commands:

```bash
# Check environment variables
vercel env ls

# View deployment logs
vercel logs

# Redeploy with fresh build
vercel --prod --force
```

## 📚 Next Steps

After deployment:

1. **Set up custom domain** (optional)
2. **Configure Supabase** with production URLs
3. **Test all functionality**
4. **Monitor performance** in Vercel dashboard

---

**🎉 Your app is now live on Vercel!**
