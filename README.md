# Ruchira E-Commerce Website

A complete, production-ready full-stack e-commerce website built with Next.js, Supabase, and Tailwind CSS.

## 🚀 Features

- **Modern Frontend**: Responsive design with Tailwind CSS
- **Product Management**: Full CRUD operations for products
- **Shopping Cart**: Persistent cart with Zustand
- **Order Management**: Complete order processing system
- **User Authentication**: Customer and admin authentication with Supabase Auth
- **Admin Panel**: Comprehensive admin dashboard for managing products and orders
- **Contact Form**: Customer inquiry system
- **Instagram Integration**: Ready for Instagram feed integration
- **WhatsApp Integration**: Direct WhatsApp contact buttons

## 📋 Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- npm or yarn package manager

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install dependencies
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for your project to be fully set up
3. Go to **Settings** → **API** and copy:
   - Project URL
   - `anon` public key
   - `service_role` key (keep this secret!)

### 3. Create Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Optional: Admin Configuration
ADMIN_EMAIL=admin@example.com

# Optional: Instagram Configuration
INSTAGRAM_ACCESS_TOKEN=your_instagram_access_token

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Set Up Database

1. In Supabase dashboard, go to **SQL Editor**
2. Copy and paste the contents of `supabase/schema.sql`
3. Run the SQL script to create all tables, policies, and functions

### 5. Set Up Storage Bucket

1. In Supabase dashboard, go to **Storage**
2. Create a new bucket named `product-images`
3. Set it to **Public bucket**
4. (Optional) Configure CORS if needed

### 6. Create Admin User

After running the schema, you need to create an admin user:

1. Sign up through the website at `/auth/signup`
2. In Supabase dashboard, go to **Authentication** → **Users**
3. Find your user and note the User ID
4. Go to **Table Editor** → `profiles`
5. Find your profile and update the `role` field to `admin`

Alternatively, you can run this SQL (replace `YOUR_USER_ID`):

```sql
UPDATE profiles SET role = 'admin' WHERE id = 'YOUR_USER_ID';
```

### 7. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/                    # Next.js app directory
│   ├── admin/             # Admin panel pages
│   ├── auth/              # Authentication pages
│   ├── products/          # Product pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── contact/           # Contact page
│   ├── about/             # About page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── layout/           # Layout components (Navbar, Footer)
│   └── products/         # Product-related components
├── lib/                   # Utility libraries
│   ├── supabase/         # Supabase client configuration
│   ├── store/            # Zustand stores
│   └── utils.ts          # Utility functions
├── supabase/             # Database schema
│   └── schema.sql        # Complete database schema
└── public/               # Static assets
```

## 🎨 Customization

### Colors and Branding

Edit `tailwind.config.js` to change the color scheme:

```js
colors: {
  primary: {
    // Your primary color palette
  },
  secondary: {
    // Your secondary color palette
  },
}
```

### Instagram Handle

Update the Instagram handle in:
- `components/layout/Footer.tsx`
- `app/page.tsx`
- `app/about/page.tsx`
- `app/contact/page.tsx`

Search for `ruchira_j74` and replace with your handle.

### WhatsApp Number

Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` with your WhatsApp number in international format (e.g., `+1234567890`).

## 📦 Adding Products

### Via Admin Panel

1. Log in as admin
2. Go to `/admin/products`
3. Click "Add Product"
4. Fill in product details
5. Upload product image
6. Click "Create Product"

### Via Supabase Dashboard

1. Go to Supabase dashboard → **Table Editor** → `products`
2. Click "Insert row"
3. Fill in required fields:
   - `name`: Product name
   - `slug`: URL-friendly version (auto-generated from name)
   - `price`: Product price (decimal)
   - `stock_quantity`: Available quantity
   - `is_visible`: Set to `true` to show on website
   - `is_featured`: Set to `true` to show on homepage

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Environment Variables for Production

Make sure to add all environment variables in your hosting platform:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_APP_URL` (your production URL)

## 🔒 Security Notes

- Never commit `.env.local` to version control
- Keep `SUPABASE_SERVICE_ROLE_KEY` secret (only use in server-side code)
- Row Level Security (RLS) is enabled on all tables
- Admin routes are protected by role checks

## 📱 Instagram Feed Integration

To display Instagram posts:

1. Set up Instagram Basic Display API
2. Get an access token
3. Add `INSTAGRAM_ACCESS_TOKEN` to `.env.local`
4. Implement the Instagram API call in `app/page.tsx` (Instagram feed section)

## 🛒 Payment Integration

Currently, the checkout process creates orders without payment processing. To add payments:

1. Choose a payment provider (Stripe, PayPal, etc.)
2. Install their SDK
3. Add payment processing in `app/checkout/page.tsx`
4. Update order status after successful payment

## 📞 Support

For issues or questions:
- Check the Supabase documentation
- Review Next.js documentation
- Check the code comments for implementation details

## 📄 License

This project is built for commercial use. Customize as needed for your business.

---

**Built with ❤️ for Ruchira**

