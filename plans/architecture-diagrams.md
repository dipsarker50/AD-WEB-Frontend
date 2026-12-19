# AgriMarket Architecture Diagrams

## 1. System Architecture Overview

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
        PWA[Progressive Web App]
        Mobile[Mobile Devices]
    end
    
    subgraph "Frontend Layer"
        NextJS[Next.js 14 Application]
        subgraph "Core Components"
            AuthProvider[AuthProvider Context]
            TokenManager[Token Manager]
            AxiosInstance[Axios Instance]
        end
    end
    
    subgraph "Backend Layer"
        API[Backend API - Railway]
        subgraph "Services"
            AuthService[Authentication Service]
            ProductService[Product Service]
            AgentService[Agent Service]
        end
    end
    
    subgraph "Data Layer"
        Database[(PostgreSQL Database)]
        Supabase[Supabase Storage]
        Redis[Redis Cache]
    end
    
    subgraph "Third-Party Services"
        Pusher[Pusher - Real-time]
        Sentry[Sentry - Monitoring]
        Vercel[Vercel - Hosting]
    end
    
    Browser --> NextJS
    NextJS --> API
    API --> Database
    API --> Supabase
    API --> Redis
    NextJS --> Pusher
    NextJS --> Sentry
    NextJS --> Vercel
    
    style NextJS fill:#e1f5e1
    style API fill:#f0f8ff
    style Database fill:#fff0f5
```

## 2. Authentication Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend as Frontend (Next.js)
    participant TokenManager
    participant Backend as Backend API
    participant DB as Database
    
    User->>Frontend: Enter credentials
    Frontend->>Frontend: Validate with Zod
    Frontend->>Backend: POST /agent/login
    Backend->>DB: Verify credentials
    DB-->>Backend: User data
    Backend-->>Frontend: JWT Token + User data
    
    alt Current Implementation
        Frontend->>TokenManager: Store token in localStorage
    else Improved Implementation
        Backend->>Frontend: Set HttpOnly cookie
        Frontend->>TokenManager: Store metadata only
    end
    
    TokenManager-->>Frontend: Token stored confirmation
    Frontend->>User: Redirect to dashboard
    
    Note over Frontend,Backend: Subsequent Requests
    User->>Frontend: Access protected route
    Frontend->>TokenManager: Get token
    TokenManager-->>Frontend: Token/Header
    Frontend->>Backend: Request with Authorization header
    Backend->>Backend: Verify JWT
    Backend-->>Frontend: Protected data
    Frontend->>User: Render protected content
```

## 3. Component Architecture Hierarchy

```mermaid
graph TD
    RootLayout[Root Layout]
    
    subgraph "Providers"
        AuthProvider[AuthProvider]
        QueryProvider[QueryProvider - Future]
        NotificationProvider[Notification Provider]
    end
    
    subgraph "Layout Components"
        Header[Header Component]
        Footer[Footer Component]
        Notification[Notification Component]
    end
    
    subgraph "Page Components"
        HomePage[Home Page]
        SignInPage[Sign In Page]
        RegisterPage[Register Page]
        DashboardPage[Dashboard Page]
        
        subgraph "Product Management"
            MyProductsPage[My Products Page]
            CreateProductPage[Create Product Page]
            EditProductPage[Edit Product Page]
            ProductDetailPage[Product Detail Page]
        end
        
        ProfilePage[Profile Page]
        EmailVerifyPage[Email Verify Page]
    end
    
    subgraph "Shared Components"
        AuthGuard[AuthGuard]
        ProductCard[Product Card]
        ProductFilter[Product Filter]
        LoadingSkeleton[Loading Skeleton]
        ErrorBoundary[Error Boundary]
    end
    
    subgraph "State Management"
        AuthStore[Auth Store - Context]
        ProductStore[Product Store - Zustand - Future]
        CartStore[Cart Store - Future]
    end
    
    subgraph "Utility Layer"
        TokenManager[Token Manager]
        AxiosInstance[Axios Instance]
        APIHooks[API Hooks]
        Validation[Validation Utilities]
    end
    
    RootLayout --> AuthProvider
    AuthProvider --> QueryProvider
    QueryProvider --> NotificationProvider
    NotificationProvider --> Header
    NotificationProvider --> Footer
    NotificationProvider --> Notification
    
    RootLayout --> HomePage
    RootLayout --> SignInPage
    RootLayout --> RegisterPage
    
    AuthGuard --> DashboardPage
    AuthGuard --> MyProductsPage
    AuthGuard --> ProfilePage
    
    DashboardPage --> ProductCard
    DashboardPage --> ProductFilter
    
    MyProductsPage --> ProductCard
    MyProductsPage --> ProductFilter
    MyProductsPage --> CreateProductPage
    MyProductsPage --> EditProductPage
    
    ProductCard --> APIHooks
    ProductFilter --> APIHooks
    
    APIHooks --> AxiosInstance
    AxiosInstance --> TokenManager
    
    AuthStore --> AuthProvider
    ProductStore --> MyProductsPage
    ProductStore --> DashboardPage
```

## 4. Data Flow Diagram

```mermaid
flowchart TD
    UserAction[User Action<br>Login/Product CRUD]
    
    subgraph "UI Layer"
        Component[React Component]
        EventHandler[Event Handler]
        StateUpdate[State Update]
    end
    
    subgraph "State Management"
        LocalState[Local State<br>useState]
        GlobalStore[Global Store<br>Zustand - Future]
        Context[Context<br>AuthProvider]
    end
    
    subgraph "API Layer"
        APIHook[API Hook]
        Axios[Axios Instance]
        Interceptor[Request/Response Interceptors]
    end
    
    subgraph "Backend Communication"
        BackendAPI[Backend API]
        ResponseHandler[Response Handler]
        ErrorHandler[Error Handler]
    end
    
    subgraph "Persistence"
        TokenStorage[Token Storage<br>LocalStorage/Cookies]
        Cache[API Cache<br>React Query - Future]
        IndexedDB[IndexedDB<br>Offline Data - Future]
    end
    
    UserAction --> Component
    Component --> EventHandler
    EventHandler --> APIHook
    EventHandler --> StateUpdate
    
    APIHook --> Axios
    Axios --> Interceptor
    Interceptor --> BackendAPI
    
    BackendAPI --> ResponseHandler
    ResponseHandler --> ErrorHandler
    ErrorHandler --> Component
    
    ResponseHandler --> StateUpdate
    StateUpdate --> LocalState
    StateUpdate --> GlobalStore
    
    Interceptor --> TokenStorage
    ResponseHandler --> Cache
    Cache --> IndexedDB
    
    LocalState --> Component
    GlobalStore --> Component
    Context --> Component
```

## 5. Deployment Architecture

```mermaid
graph LR
    subgraph "Development"
        Dev[Developer Machine]
        Git[Git Repository]
        CI[CI/CD Pipeline]
    end
    
    subgraph "Build Process"
        NextBuild[Next.js Build]
        TypeCheck[TypeScript Compilation]
        TestRun[Test Execution]
        BundleAnalyze[Bundle Analysis]
    end
    
    subgraph "Hosting - Vercel"
        EdgeNetwork[Vercel Edge Network]
        CDN[Global CDN]
        Serverless[Serverless Functions]
    end
    
    subgraph "Backend Infrastructure"
        RailwayAPI[Railway - Backend API]
        SupabaseStorage[Supabase - File Storage]
        PostgresDB[PostgreSQL - Database]
        RedisCache[Redis - Cache]
    end
    
    subgraph "Monitoring & Analytics"
        SentryMonitoring[Sentry - Error Tracking]
        VercelAnalytics[Vercel Analytics]
        Logging[Structured Logging]
    end
    
    Dev --> Git
    Git --> CI
    CI --> NextBuild
    NextBuild --> TypeCheck
    TypeCheck --> TestRun
    TestRun --> BundleAnalyze
    BundleAnalyze --> EdgeNetwork
    
    EdgeNetwork --> CDN
    EdgeNetwork --> Serverless
    
    Serverless --> RailwayAPI
    RailwayAPI --> PostgresDB
    RailwayAPI --> SupabaseStorage
    RailwayAPI --> RedisCache
    
    EdgeNetwork --> SentryMonitoring
    EdgeNetwork --> VercelAnalytics
    Serverless --> Logging
    
    CDN --> Users[End Users]
```

## 6. Security Architecture

```mermaid
graph TD
    subgraph "Authentication"
        JWT[JWT Tokens]
        HttpOnly[HttpOnly Cookies]
        CSRF[CSRF Tokens]
        Refresh[Refresh Tokens]
    end
    
    subgraph "Authorization"
        RBAC[Role-Based Access Control]
        Middleware[Route Middleware]
        AuthGuard[Component Guard]
        PermissionCheck[Permission Checks]
    end
    
    subgraph "Data Protection"
        HTTPS[HTTPS/TLS 1.3]
        InputValidation[Input Validation]
        XSSPrevention[XSS Prevention]
        CSP[Content Security Policy]
    end
    
    subgraph "Monitoring & Response"
        RateLimit[Rate Limiting]
        AuditLog[Audit Logging]
        IntrusionDetect[Intrusion Detection]
        SecurityScan[Security Scanning]
    end
    
    subgraph "Third-Party Security"
        DependencyCheck[Dependency Scanning]
        SecretManagement[Secret Management]
        VulnerabilityScan[Vulnerability Scanning]
        ComplianceCheck[Compliance Checks]
    end
    
    User[User Request] --> HTTPS
    HTTPS --> InputValidation
    InputValidation --> JWT
    JWT --> HttpOnly
    HttpOnly --> CSRF
    CSRF --> RBAC
    
    RBAC --> Middleware
    Middleware --> AuthGuard
    AuthGuard --> PermissionCheck
    
    PermissionCheck --> XSSPrevention
    XSSPrevention --> CSP
    
    CSP --> RateLimit
    RateLimit --> AuditLog
    AuditLog --> IntrusionDetect
    
    IntrusionDetect --> DependencyCheck
    DependencyCheck --> SecretManagement
    SecretManagement --> VulnerabilityScan
    VulnerabilityScan --> ComplianceCheck
```

## 7. Performance Optimization Flow

```mermaid
flowchart LR
    subgraph "Initial Load Optimizations"
        A1[Code Splitting]
        A2[Tree Shaking]
        A3[Bundle Optimization]
        A4[Prefetching]
    end
    
    subgraph "Runtime Optimizations"
        B1[Memoization]
        B2[Virtualization]
        B3[Lazy Loading]
        B4[Caching]
    end
    
    subgraph "Network Optimizations"
        C1[HTTP/2 Push]
        C2[CDN Caching]
        C3[Image Optimization]
        C4[Compression]
    end
    
    subgraph "Data Fetching Optimizations"
        D1[React Query]
        D2[SWR]
        D3[Optimistic Updates]
        D4[Background Sync]
    end
    
    UserRequest[User Request] --> A1
    A1 --> A2
    A2 --> A3
    A3 --> A4
    
    A4 --> B1
    B1 --> B2
    B2 --> B3
    B3 --> B4
    
    B4 --> C1
    C1 --> C2
    C2 --> C3
    C3 --> C4
    
    C4 --> D1
    D1 --> D2
    D2 --> D3
    D3 --> D4
    
    D4 --> FastResponse[Fast User Experience]
```

## 8. Migration Path to Improved Architecture

```mermaid
timeline
    title Architecture Evolution Timeline
    section Phase 1: Foundation
        Security Hardening : JWT to HttpOnly<br>CSRF Protection
        Code Cleanup : Remove dead code<br>TypeScript strict mode
    section Phase 2: State Management
        Zustand Integration : Global product state<br>Cart management
        React Query : API caching<br>Background updates
    section Phase 3: Performance
        Code Splitting : Dynamic imports<br>Route-based splitting
        Image Optimization : WebP conversion<br>Lazy loading
    section Phase 4: Developer Experience
        Testing Suite : Jest + RTL<br>E2E with Cypress
        Documentation : Storybook<br>API docs
    section Phase 5: Advanced Features
        Real-time Updates : Pusher integration<br>Live notifications
        PWA : Offline support<br>Push notifications
    section Phase 6: Scalability
        Micro-frontends : Module federation<br>Independent deploys
        Edge Computing : Vercel Edge<br>Global performance
```

## Diagram Usage Notes

1. **Current State vs Future State**: Some diagrams show both current architecture (solid lines) and planned improvements (dashed lines or "Future" labels).

2. **Implementation Priority**: 
   - Red elements indicate security-critical items
   - Green elements indicate performance optimizations  
   - Blue elements indicate developer experience improvements

3. **Dependencies**: Arrows show data flow and dependency direction.

4. **Mermaid Compatibility**: These diagrams are compatible with Mermaid.js and can be rendered in documentation, README files, or architecture documents.

These diagrams provide visual representation of the AgriMarket architecture at multiple levels, from high-level system overview to detailed data flows and security considerations.