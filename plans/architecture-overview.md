# AgriMarket Frontend - Architecture Overview

## Project Summary
**AgriMarket** is a Next.js 14 agricultural marketplace platform connecting farmers, agents, and customers. The application provides a comprehensive solution for agricultural product management, agent verification, and marketplace transactions.

## Technology Stack

### Core Framework
- **Next.js 14** with App Router
- **React 19** with React Compiler enabled
- **TypeScript** for type safety
- **Tailwind CSS** with DaisyUI for styling

### Key Dependencies
- **Authentication**: JWT-based with custom TokenManager
- **HTTP Client**: Axios with interceptors
- **Validation**: Zod for form validation
- **Real-time**: Pusher.js for notifications
- **UI Components**: DaisyUI component library
- **State Management**: React Context (AuthProvider)

### Development Tools
- **PostCSS** with Autoprefixer
- **Tailwind CSS** v3.4
- **TypeScript** v5

## Architecture Overview

### Directory Structure
```
app/
├── layout.tsx              # Root layout with AuthProvider
├── page.tsx               # Landing page
├── dashboard/             # Agent dashboard
├── signin/               # Authentication
├── register/             # Agent registration
├── email-verify/         # Email verification
├── myproducts/           # Product management
│   ├── create/          # Create new products
│   └── edit/[id]/       # Edit existing products
├── product/              # Product browsing
│   └── [id]/            # Product details
└── profile/              # User profile

components/
├── AuthProvider.tsx     # Authentication context
├── AuthGuard.tsx        # Route protection
├── header.tsx           # Navigation header
├── footer.tsx           # Site footer
├── card.tsx             # Product cards
├── filter.tsx           # Product filtering
└── notification.tsx     # Toast notifications

lib/
├── authSSR.ts           # Server-side auth
├── authCSR.ts           # Client-side auth
├── tokenManager.ts      # Token storage/management
├── axios.ts             # HTTP client configuration
├── vercelConfig.ts      # Environment configuration
└── pusher.ts            # Real-time notifications

interfaces/
├── Product.ts           # Product data models
└── agent.ts             # Agent data models
```

## Key Architectural Patterns

### 1. Authentication Architecture
- **Dual-layer authentication**: SSR (server-side) and CSR (client-side)
- **Token-based JWT authentication** with localStorage fallback
- **AuthProvider Context** for global auth state management
- **TokenManager** class for secure token storage with memory fallback
- **Axios interceptors** for automatic token injection and 401 handling

### 2. Data Flow
```
Frontend → Axios Instance → Backend API (Railway/Supabase)
    ↓
TokenManager (JWT Storage)
    ↓
AuthProvider (Context)
    ↓
Protected Routes (AuthGuard)
```

### 3. Component Architecture
- **Layout Components**: Header, Footer, Notification wrapper
- **Business Components**: ProductCard, Filter, AuthGuard
- **Page Components**: App Router pages with server/client components as needed
- **Provider Pattern**: AuthProvider for global state

### 4. API Integration
- **Environment-aware configuration** (VercelConfigManager)
- **Base URL configuration** for different environments
- **Automatic retry and error handling** in axios interceptors
- **CSRF protection** through cookie configuration

### 5. State Management
- **React Context** for authentication state
- **Local state** for component-specific data
- **URL state** for filtering and routing
- **LocalStorage** for persistent auth tokens

## Data Models

### Agent Interface
```typescript
interface AgentInterface {
  id: number;
  fullName: string;
  address: string;
  email: string;
  phone: string;
  age: number;
  experience?: string;
  bio?: string;
  nidNumber: string;
  nidImage?: string;
  status: AgentStatus; // ACTIVE | INACTIVE
  isEmailVerified: boolean;
}
```

### Product Interface
```typescript
interface ProductInterface {
  id: number;
  name: string;
  description?: string;
  price: number;
  unit?: string; // 'kg', 'piece', 'dozen', 'liter'
  stock: number;
  category?: string; // vegetables, fruits, grains, dairy, meat, seeds, other
  imageUrl?: string;
  agentId: number;
  agent: AgentInterface;
  rating?: number;
  reviewCount?: number;
  discount?: number;
  isOrganic?: boolean;
  location?: string;
  harvestDate?: Date | string;
  expiryDate?: Date | string;
  tags?: string[];
}
```

## Routing Strategy
- **App Router** with file-based routing
- **Dynamic routes** for product details (`/product/[id]`)
- **Nested routes** for product management (`/myproducts/create`, `/myproducts/edit/[id]`)
- **Protected routes** using AuthGuard component
- **Middleware-ready** for future authentication enhancements

## Deployment Configuration
- **Vercel deployment** optimized configuration
- **Environment variables** for API endpoints
- **Image optimization** with Next.js Image component
- **Security headers** configured in next.config.ts
- **CORS configuration** for backend communication

## Current Backend Integration
- **Primary API**: `ad-web-backend-production.up.railway.app`
- **Image Storage**: Supabase (`jltfbcyrosgondzdttsk.supabase.co`)
- **Authentication Endpoints**: `/agent/login`, `/agent/verify-auth`
- **Product Endpoints**: `/agent/agentproducts`, `/product/*`
- **Real-time**: Pusher for notifications

## Build & Development
- **Development server**: `npm run dev` (port 7001)
- **Production build**: `npm run build`
- **Start production**: `npm start` (port 7001)
- **React Compiler**: Enabled for performance optimization