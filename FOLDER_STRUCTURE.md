# RefuelNow - Folder Structure

## Project Organization

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx              # Main navigation header
│   │   ├── ProtectedRoute.tsx      # Route authentication wrapper
│   │   └── PromotionCard.tsx       # Promotional component
│   ├── charts/
│   │   └── SimpleChart.tsx         # Reusable chart component
│   ├── common/
│   │   └── StatusBadge.tsx         # Status indicator component
│   └── ui/                         # shadcn UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── ...
│
├── contexts/
│   ├── AuthContext.tsx             # Authentication state management
│   └── BookingContext.tsx          # Booking state management
│
├── hooks/
│   ├── use-toast.ts                # Toast notification hook
│   └── use-mobile.tsx              # Mobile detection hook
│
├── lib/
│   └── utils.ts                    # Utility functions
│
├── pages/
│   ├── auth/                       # Authentication pages
│   │   ├── user/
│   │   │   ├── Login.tsx           # User login page
│   │   │   └── Register.tsx        # User registration page
│   │   └── admin/
│   │       ├── Login.tsx           # Admin login page
│   │       └── Register.tsx        # Admin registration page
│   │
│   ├── user/                       # User/Customer management pages
│   │   ├── Dashboard.tsx           # User dashboard
│   │   ├── BookGas.tsx             # Gas booking page
│   │   ├── Cart.tsx                # Shopping cart
│   │   ├── History.tsx             # Order history
│   │   ├── OrderDetails.tsx        # Order details view
│   │   ├── Subscriptions.tsx       # Subscription management
│   │   ├── Notifications.tsx       # User notifications
│   │   ├── Profile.tsx             # User profile
│   │   └── Settings.tsx            # User settings
│   │
│   ├── admin/                      # Admin management pages
│   │   ├── Dashboard.tsx           # Admin dashboard
│   │   ├── Orders.tsx              # Orders overview
│   │   ├── OrderManagement.tsx     # Detailed order management
│   │   ├── Users.tsx               # User management
│   │   ├── Inventory.tsx           # Inventory management
│   │   ├── Delivery.tsx            # Delivery personnel management
│   │   ├── Complaints.tsx          # Customer complaints
│   │   ├── Promotions.tsx          # Promotions & discounts
│   │   └── Analytics.tsx           # Analytics dashboard
│   │
│   ├── delivery/                   # Delivery personnel pages
│   │   └── Dashboard.tsx           # Delivery dashboard
│   │
│   ├── Landing.tsx                 # Public landing page
│   ├── NotFound.tsx                # 404 error page
│   └── Unauthorized.tsx            # 403 unauthorized page
│
├── types/
│   └── index.ts                    # TypeScript type definitions
│
├── App.tsx                         # Main app component with routes
├── main.tsx                        # App entry point
└── index.css                       # Global styles

public/
├── robots.txt                      # SEO robots file
└── favicon.ico                     # Site favicon
```

## Key Features by Module

### Authentication (`/auth`)
- Separate login/register flows for users and admins
- Form validation and error handling
- Password visibility toggle
- Session management

### User Management (`/user`)
- Dashboard with order overview
- Gas cylinder booking system
- Shopping cart functionality
- Order tracking and history
- Subscription management
- Profile and settings

### Admin Management (`/admin`)
- Comprehensive admin dashboard
- Order management and tracking
- User account management
- Inventory control
- Delivery personnel management
- Customer complaint handling
- Promotional campaigns
- Analytics and reports

### Delivery Management (`/delivery`)
- Delivery personnel dashboard
- Order assignments
- Route optimization

## Route Protection

All routes are protected using the `ProtectedRoute` component which:
- Checks authentication status
- Validates user roles
- Redirects unauthorized users
- Shows loading states

## State Management

- **AuthContext**: Global authentication state
- **BookingContext**: Booking flow state
- **React Query**: Server state management

## Design System

- Tailwind CSS with custom design tokens
- shadcn/ui component library
- Responsive design for all screen sizes
- Dark/Light mode support
