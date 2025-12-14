# Project Structure

This document explains the folder structure of the Ruchira e-commerce website.

## Root Directory

```
ruchira-ecommerce/
├── app/                    # Next.js 14 App Router directory
├── components/            # Reusable React components
├── lib/                   # Utility libraries and helpers
├── supabase/             # Database schema and migrations
├── public/               # Static assets (images, fonts, etc.)
├── .env.example          # Environment variables template
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── README.md             # Main documentation
```

## `/app` Directory

Next.js 14 uses the App Router. Each folder represents a route.

```
app/
├── layout.tsx            # Root layout (Navbar, Footer, global styles)
├── page.tsx              # Homepage (/)
├── globals.css           # Global CSS styles
│
├── products/             # Product pages
│   ├── page.tsx         # Product listing (/products)
│   └── [slug]/          # Dynamic product detail pages
│       └── page.tsx     # Individual product page (/products/:slug)
│
├── cart/                # Shopping cart
│   └── page.tsx         # Cart page (/cart)
│
├── checkout/            # Checkout process
│   └── page.tsx         # Checkout page (/checkout)
│
├── orders/              # Order pages
│   └── [id]/            # Order detail pages
│       └── page.tsx     # Individual order page (/orders/:id)
│
├── auth/                # Authentication
│   ├── login/           # Login page
│   │   └── page.tsx     # (/auth/login)
│   └── signup/          # Signup page
│       └── page.tsx     # (/auth/signup)
│
├── account/             # User account
│   └── page.tsx         # Account dashboard (/account)
│
├── admin/               # Admin panel (protected)
│   ├── page.tsx         # Admin dashboard (/admin)
│   ├── products/        # Product management
│   │   ├── page.tsx     # Product list (/admin/products)
│   │   ├── new/         # Add new product
│   │   │   └── page.tsx # (/admin/products/new)
│   │   └── [id]/        # Edit product
│   │       └── page.tsx # (/admin/products/:id)
│   ├── orders/          # Order management
│   │   ├── page.tsx     # Order list (/admin/orders)
│   │   └── [id]/        # Order detail
│   │       └── page.tsx # (/admin/orders/:id)
│   └── messages/        # Contact messages
│       └── page.tsx     # (/admin/messages)
│
├── about/               # About page
│   └── page.tsx         # (/about)
│
└── contact/             # Contact page
    └── page.tsx         # (/contact)
```

## `/components` Directory

Reusable React components organized by feature.

```
components/
├── layout/              # Layout components
│   ├── Navbar.tsx      # Main navigation bar
│   └── Footer.tsx      # Site footer
│
└── products/           # Product-related components
    ├── ProductCard.tsx # Product card for listings
    ├── ProductFilters.tsx # Product filtering sidebar
    └── ProductActions.tsx # Add to cart, quantity selector
```

## `/lib` Directory

Utility libraries and helper functions.

```
lib/
├── supabase/           # Supabase client configuration
│   ├── client.ts      # Client-side Supabase client
│   ├── server.ts      # Server-side Supabase client
│   └── types.ts       # TypeScript types for database
│
├── store/             # State management (Zustand)
│   └── cartStore.ts   # Shopping cart state
│
└── utils.ts           # Utility functions (formatPrice, generateSlug, etc.)
```

## `/supabase` Directory

Database schema and migrations.

```
supabase/
└── schema.sql         # Complete database schema
                        # - Tables (profiles, products, orders, etc.)
                        # - Row Level Security policies
                        # - Triggers and functions
```

## Key Files Explained

### `app/layout.tsx`
- Root layout component
- Wraps all pages
- Includes Navbar, Footer, and global providers (Toaster)

### `app/page.tsx`
- Homepage
- Displays featured products
- Shows product grid
- Instagram feed section

### `components/layout/Navbar.tsx`
- Main navigation
- Cart icon with item count
- User menu (login/logout)
- Admin link (if admin)

### `lib/supabase/client.ts`
- Client-side Supabase client
- Used in client components (`'use client'`)
- Handles authentication, queries from browser

### `lib/supabase/server.ts`
- Server-side Supabase client
- Used in Server Components
- More secure, can use service role key

### `lib/store/cartStore.ts`
- Zustand store for shopping cart
- Persists to localStorage
- Manages cart items, quantities, totals

### `supabase/schema.sql`
- Complete database setup
- Creates all tables
- Sets up RLS policies
- Creates triggers and functions

## File Naming Conventions

- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Pages**: lowercase (e.g., `page.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Types**: camelCase with `.ts` (e.g., `types.ts`)

## Route Structure

Next.js App Router uses folder structure for routing:

- `app/page.tsx` → `/`
- `app/products/page.tsx` → `/products`
- `app/products/[slug]/page.tsx` → `/products/:slug`
- `app/admin/products/new/page.tsx` → `/admin/products/new`

## Component Types

### Server Components (Default)
- No `'use client'` directive
- Rendered on server
- Can directly access database
- Better performance

### Client Components
- Has `'use client'` directive
- Rendered in browser
- Can use hooks, state, events
- Used for interactive features

## Data Flow

1. **Server Components** fetch data from Supabase
2. **Client Components** handle user interactions
3. **Zustand Store** manages client-side state (cart)
4. **Supabase** handles database and authentication

---

This structure follows Next.js 14 best practices and is scalable for future growth.

