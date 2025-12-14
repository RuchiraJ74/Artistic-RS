# Deployment Guide

This guide will walk you through deploying your Ruchira e-commerce website to production.

## Prerequisites

- GitHub account
- Vercel account (free tier works)
- Supabase project (already set up)

## Step 1: Push to GitHub

1. Initialize git repository (if not already):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

## Step 3: Add Environment Variables

In Vercel dashboard, go to **Settings** → **Environment Variables** and add:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

**Important**: 
- Add these for **Production**, **Preview**, and **Development** environments
- Replace `NEXT_PUBLIC_APP_URL` with your actual Vercel domain after first deployment

## Step 4: Deploy

1. Click "Deploy"
2. Wait for the build to complete (usually 2-3 minutes)
3. Your site will be live at `https://your-project.vercel.app`

## Step 5: Update Supabase Settings

1. In Supabase dashboard, go to **Settings** → **API**
2. Update **Site URL** to your Vercel domain
3. Add your Vercel domain to **Redirect URLs**:
   - `https://your-domain.vercel.app/**`
   - `https://your-domain.vercel.app/auth/callback`

## Step 6: Custom Domain (Optional)

1. In Vercel dashboard, go to **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_APP_URL` in environment variables
5. Update Supabase redirect URLs with your custom domain

## Post-Deployment Checklist

- [ ] Test user registration
- [ ] Test admin login
- [ ] Test product creation
- [ ] Test order placement
- [ ] Test contact form
- [ ] Verify WhatsApp links work
- [ ] Verify Instagram links work
- [ ] Check mobile responsiveness
- [ ] Test checkout process

## Troubleshooting

### Build Errors

- Check that all environment variables are set
- Verify Supabase connection
- Check build logs in Vercel dashboard

### Authentication Issues

- Verify Supabase redirect URLs are correct
- Check that `NEXT_PUBLIC_SUPABASE_URL` and keys are correct
- Ensure RLS policies are set up correctly

### Image Upload Issues

- Verify Supabase storage bucket is public
- Check CORS settings in Supabase storage
- Verify storage bucket name matches code (`product-images`)

## Monitoring

- Use Vercel Analytics (available in dashboard)
- Monitor Supabase usage in Supabase dashboard
- Set up error tracking (Sentry, etc.) if needed

## Updates

To update your site:
1. Make changes locally
2. Commit and push to GitHub
3. Vercel will automatically redeploy

---

**Your site is now live! 🎉**

