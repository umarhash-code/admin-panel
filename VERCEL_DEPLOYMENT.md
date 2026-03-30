# Vercel Deployment Guide

## 🚀 Quick Deploy Summary

| Step | Action | Time |
|------|--------|------|
| 1 | Push code to GitHub | ✅ Done |
| 2 | Connect to Vercel | 5 min |
| 3 | Add Firebase environment variables | 5 min |
| 4 | Add custom domain | 5 min |
| 5 | Configure DNS records | 24-48 hours |
| **Total** | **Full deployment** | **24-48 hours** |

---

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

### Step 1: Add Domain in Vercel Dashboard
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your **admin-panel** project
3. Click **Settings** (top menu)
4. Click **Domains** (left sidebar)
5. Click **"Add"** button
6. Enter your domain:
   - Full domain: `admin.yourdomain.com`
   - Or root domain: `yourdomain.com`
7. Click **"Add Domain"**

### Step 2: Configure DNS Records

Vercel will show you DNS records to add. You have **2 options**:

#### Option A: Use Vercel Nameservers (RECOMMENDED - Easiest)
Vercel suggests using their nameservers:
1. Go to [Vercel Domains Tab](https://vercel.com/dashboard/domains)
2. Find your domain in the list
3. Click on it
4. Select **"Nameservers"**
5. Copy the 4 nameserver addresses provided
6. Go to your domain registrar (GoDaddy, Namecheap, Route53, etc.)
7. Replace their nameservers with Vercel's:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
   - `ns3.vercel-dns.com`
   - `ns4.vercel-dns.com`
8. Save changes (can take 24-48 hours to propagate)

#### Option B: Manual DNS Records (Advanced)
If you want to keep your current registrar:

1. In Vercel, look for DNS records section
2. You'll see a table with records to add
3. Go to your domain registrar's DNS settings
4. Add these records:

| Type | Name | Value |
|------|------|-------|
| CNAME | `admin` | `cname.vercel.com` |
| A | `@` | `76.76.19.89` |
| AAAA | `@` | `2606:4700:4700::1111` |

**Where to add DNS records by registrar:**

**GoDaddy:**
- DNS Settings → Records → Add Record

**Namecheap:**
- Advanced DNS → Add New Record

**Route53 (AWS):**
- Hosted Zones → Create Record

**Cloudflare:**
- DNS → Add record

### Step 3: Verify Domain in Vercel

1. Return to Vercel dashboard
2. In **Domains** section, find your domain
3. Vercel auto-checks every few minutes
4. Once verified, status changes from ⏳ to ✅
5. May take up to 48 hours for DNS propagation

### Step 4: Test Your Domain

```bash
# Check DNS propagation
nslookup admin.yourdomain.com

# Or visit in browser
https://admin.yourdomain.com
```

### Troubleshooting DNS Issues

**Domain still shows as pending after 24 hours:**
1. Verify DNS records are correct
2. Clear browser cache: `Ctrl+Shift+Delete`
3. Wait another 24 hours
4. Check DNS propagation: [whatsmydns.net](https://whatsmydns.net)

**SSL Certificate not generating:**
1. Ensure domain DNS is properly configured first
2. Vercel issues SSL automatically
3. Wait 5-10 minutes after DNS verification
4. Check Vercel Domains tab for certificate status

**Getting 404 on custom domain:**
1. Ensure the domain is correctly added in Vercel
2. Check that environment variables are set
3. Redeploy project: **Deployments** → **Redeploy**
4. Clear cache and try again

### SSL/TLS Certificate

Vercel provides **FREE SSL certificates** automatically:
- ✅ Auto-issued for all domains
- ✅ Automatically renews
- ✅ 256-bit encryption
- ✅ No configuration needed

View certificate status: **Settings** → **Domains** → Click domain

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
