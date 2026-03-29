# Vercel Deployment Guide

## Quick Start - Deploy to Vercel

### Option 1: Automatic Deployment (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **"Add New..."** → **"Project"**
4. Select the **admin-panel** repository
5. Click **"Import"**
6. Vercel will auto-detect Vite settings

### Option 2: Manual Deployment via CLI

#### Install Vercel CLI:
```bash
npm install -g vercel
```

#### Deploy:
```bash
cd admin-dashboard
vercel
# Follow the prompts
```

---

## Environment Variables Setup

Before deployment, configure Firebase credentials in Vercel:

1. Go to your Vercel Project Settings
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable as `Secret`:

| Variable | Value |
|----------|-------|
| `VITE_FIREBASE_API_KEY` | Your Firebase API Key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Your Firebase Auth Domain |
| `VITE_FIREBASE_PROJECT_ID` | Your Firebase Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Your Firebase Storage Bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Your Firebase Messaging Sender ID |
| `VITE_FIREBASE_APP_ID` | Your Firebase App ID |

### Finding Your Firebase Credentials:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Click ⚙️ **Settings** → **Project Settings**
4. Scroll to **Your apps** section
5. Copy the config values

---

## Domain Configuration

### Connect Custom Domain:
1. In Vercel: **Settings** → **Domains**
2. Click **"Add"**
3. Enter your domain (e.g., `admin.yourdomain.com`)
4. Follow DNS configuration instructions

### DNS Records to Add:
- **A Record**: `76.76.19.89`
- **CNAME**: `cname.vercel.com` (if using subdomain)

---

## Build & Deployment Details

- **Framework**: Vite (React)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
- **Node Version**: 18.x (Recommended)

---

## Post-Deployment Checklist

- [ ] Environment variables configured
- [ ] Custom domain connected
- [ ] Firebase is accessible from admin panel
- [ ] Login functionality works
- [ ] Can create/edit/delete places
- [ ] File uploads working
- [ ] Admin authentication functional

---

## Rollback & Redeployment

### Trigger Redeploy:
```bash
git push origin main
```
(Automatic redeploy on push)

### Manual Redeploy:
1. Vercel Dashboard → **Deployments**
2. Click **"..."** on latest deployment
3. Select **"Redeploy"**

---

## Troubleshooting

### Build Fails
- Check Node version: `node --version`
- Clear cache: Delete `node_modules` and `.next`
- Run locally: `npm run build`

### Environment Variables Not Loaded
- Ensure variables are marked as **Secret**
- Redeploy after adding variables
- Check that variable names match exactly

### Firebase Connection Issues
- Verify Firebase credentials
- Check CORS settings in Firestore
- Ensure security rules allow read/write

---

## Support

- [Vercel Docs](https://vercel.com/docs)
- [Firebase Docs](https://firebase.google.com/docs)
- [Vite Docs](https://vitejs.dev)
