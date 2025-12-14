# Quick Setup Guide

Follow these steps to get your Ruchira e-commerce website up and running.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - **Name**: Your project name
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to you
5. Wait 2-3 minutes for project setup

## Step 3: Get Supabase Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")
   - **service_role** key (under "Project API keys" - keep this secret!)

## Step 4: Set Up Database

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Open `supabase/schema.sql` from this project
4. Copy ALL the SQL code
5. Paste into Supabase SQL Editor
6. Click "Run" (or press Ctrl+Enter)
7. Wait for "Success" message

## Step 5: Create Storage Bucket

1. In Supabase dashboard, go to **Storage**
2. Click "Create a new bucket"
3. Name: `product-images`
4. **Important**: Toggle "Public bucket" to ON
5. Click "Create bucket"

## Step 6: Create Environment File

1. Create `.env.local` in the project root
2. Copy from `.env.example` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Replace:
- `your-project.supabase.co` with your actual Supabase URL
- `your-anon-key-here` with your anon key
- `your-service-role-key-here` with your service_role key
- `+1234567890` with your WhatsApp number

## Step 7: Create Admin User

### Option A: Through Website (Recommended)

1. Start the dev server: `npm run dev`
2. Go to `http://localhost:3000/auth/signup`
3. Create an account with your email
4. In Supabase dashboard → **Table Editor** → `profiles`
5. Find your profile row
6. Click to edit
7. Change `role` from `customer` to `admin`
8. Save

### Option B: Through SQL

1. Sign up through the website first
2. In Supabase dashboard → **Authentication** → **Users**
3. Copy your User ID
4. Go to **SQL Editor**
5. Run:

```sql
UPDATE profiles SET role = 'admin' WHERE id = 'YOUR_USER_ID_HERE';
```

## Step 8: Run the Website

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Step 9: Add Your First Product

1. Log in as admin
2. Go to `/admin/products`
3. Click "Add Product"
4. Fill in product details
5. Upload an image
6. Click "Create Product"

## Troubleshooting

### "Failed to fetch" errors
- Check your `.env.local` file has correct values
- Make sure Supabase project is active
- Verify you copied the keys correctly

### "Row Level Security" errors
- Make sure you ran the SQL schema completely
- Check that RLS policies were created (in Supabase → Authentication → Policies)

### Image upload not working
- Verify `product-images` bucket exists
- Check bucket is set to "Public"
- Make sure you're logged in as admin

### Can't access admin panel
- Verify your profile has `role = 'admin'` in the `profiles` table
- Try logging out and back in

## Next Steps

- Customize colors in `tailwind.config.js`
- Update Instagram handle (search for `ruchira_j74`)
- Add your products
- Customize the About page content
- Set up payment gateway (optional)

## Need Help?

- Check `README.md` for detailed documentation
- Review `DEPLOYMENT.md` for production deployment
- Check Supabase documentation: [supabase.com/docs](https://supabase.com/docs)

---

**You're all set! 🎉**

