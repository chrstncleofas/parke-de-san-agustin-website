# Parke de San Agustin Website - Netlify Deployment Guide

## Step 0: Pre-Deployment Checklist
Before deploying, make sure:
- [ ] All images are optimized and in `/public/` or `/src/assets/` folder
- [ ] Contact form/section is working locally
- [ ] All mobile responsiveness is tested
- [ ] No console errors in browser
- [ ] All external links work

```bash
# Test your build locally first
npm run build
```

## Step 1: Build the Website

### Option 1: Use deploy.bat (Easiest)
Double-click `deploy.bat` — it will build and give you instructions.

### Option 2: Manual build
```bash
cd c:\Users\Christian\Desktop\Projects\websites\parke-de-san-agustin-website
npm install
npm run build
```

## Step 2: Deploy to Netlify

### Option A: Drag & Drop Deployment (Same as IbayTech) ← RECOMMENDED

1. **Go to Netlify**:
   - Visit: https://app.netlify.com/drop
   - Sign up/Login with your account

2. **Deploy via Drag & Drop**:
   - Drag the entire `build` folder to the deployment area
   - Wait for deployment to complete
   - You'll get a random URL like: `https://amazing-name-123456.netlify.app`

3. **Done!** Your site is live instantly.

### Option B: Git Repository Deployment (Auto-deploy on every push)

1. **Create a GitHub Repository**:
   ```bash
   cd c:\Users\Christian\Desktop\Projects\websites\parke-de-san-agustin-website
   git init
   git add .
   git commit -m "Initial commit - Parke de San Agustin website"
   
   # Create repository on GitHub.com then:
   git remote add origin https://github.com/YOUR_USERNAME/parke-de-san-agustin-website.git
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to: https://app.netlify.com/
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" and authorize
   - Select your repository
   - Build settings (auto-detected from netlify.toml):
     - **Build command**: `npm run build`
     - **Publish directory**: `build`
   - Click "Deploy site"

### Option C: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=build
```

## Step 3: Custom Domain Setup (Optional)

1. **Go to Netlify Dashboard**: Site Settings → Domain management
2. **Click "Add custom domain"**
3. **Enter your domain** (e.g., `parkedesanagustin.com`)
4. **Configure DNS at your domain registrar**:

#### If using GoDaddy (same as IbayTech):
1. Login to GoDaddy Dashboard
2. Go to: My Products → Domains → Manage → DNS
3. Edit A Record:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5 (Netlify IP)
   ```
4. Update CNAME Record:
   ```
   Type: CNAME
   Name: www
   Value: YOUR-SITE-NAME.netlify.app
   ```

#### Alternative: Use Netlify DNS
Change nameservers in your registrar to:
```
dns1.p03.nsone.net
dns2.p03.nsone.net
dns3.p03.nsone.net
dns4.p03.nsone.net
```

### DNS Propagation Timeline
```
⚡ 15-30 minutes: Early locations
🔄 1-6 hours: Most common timeframe
⏳ 6-12 hours: Conservative estimate  
🌍 24-48 hours: Worldwide guarantee
```

## Step 4: SSL Certificate
- **Free SSL from Let's Encrypt** — automatic!
- HTTPS enabled automatically after domain is configured
- Auto-renewal every 3 months

## Configuration Files Already Set Up

### `netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = "build/"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### `public/_redirects`
```
/*    /index.html   200
```

## Quick Deploy Steps (TL;DR):

1. Run `deploy.bat` or `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the `build` folder
4. Done! Site is live!
5. (Optional) Add custom domain in Site Settings

## Build Folder Location:
```
c:\Users\Christian\Desktop\Projects\websites\parke-de-san-agustin-website\build\
```

## Troubleshooting:

### Issue: "Page Not Found" on refresh
**Solution**: `_redirects` file exists in `public/` with `/* /index.html 200`

### Issue: Images not loading
**Solution**: Check image paths — use `/images/` for public folder images

### Issue: Contact form not working
**Solution**: Add `netlify` attribute to form and hidden input field

## Technology Stack:
- **Frontend**: React + TypeScript + Tailwind CSS
- **Hosting**: Netlify with global CDN
- **Security**: HTTPS with automatic SSL renewal
- **Performance**: Optimized for mobile and desktop
