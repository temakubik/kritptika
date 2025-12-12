# Authentication System with NextAuth and Prisma

A complete authentication system built with Next.js 14 (App Router), NextAuth.js, Prisma, and SQLite. Features credential-based signup/login with password hashing, session management, and protected routes.

## Features

- **NextAuth.js Integration**: Full authentication system with App Router support
- **Prisma Database**: SQLite database with NextAuth.js models (User, Account, Session, VerificationToken)
- **Credential-based Authentication**: Email/password signup and login with bcrypt password hashing
- **Protected Routes**: Middleware-based route protection for authoring areas
- **Custom Auth Hook**: React hook for accessing user/session context
- **Form Validation**: Client-side and server-side validation for all forms
- **Mobile-friendly UI**: Responsive design with Tailwind CSS
- **Author Dashboard**: Protected dashboard for managing user posts
- **Post Management**: Create, edit, delete posts with authentication checks

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Authentication**: NextAuth.js v4
- **Database**: Prisma ORM with SQLite
- **Styling**: Tailwind CSS
- **Password Hashing**: bcrypt
- **Form Handling**: React hooks with validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
Create a `.env` file with:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here-change-in-production"
```

3. **Generate Prisma client:**
```bash
npx prisma generate
```

4. **Run database migrations:**
```bash
npx prisma migrate dev --name init
```

5. **Start the development server:**
```bash
npm run dev
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts      # NextAuth configuration
│   │   │   └── register/route.ts           # User registration endpoint
│   │   └── posts/
│   │       ├── route.ts                    # Posts CRUD (GET, POST)
│   │       └── [id]/route.ts               # Single post CRUD
│   ├── auth/
│   │   ├── signin/page.tsx                 # Login page
│   │   └── signup/page.tsx                 # Registration page
│   ├── dashboard/page.tsx                  # Protected user dashboard
│   ├── posts/
│   │   └── new/page.tsx                    # Create new post
│   ├── layout.tsx                          # Root layout with providers
│   └── page.tsx                            # Home page
├── components/
│   └── Navigation.tsx                      # Navigation component
├── hooks/
│   └── useAuth.tsx                         # Custom auth hook
├── lib/
│   ├── auth.ts                             # NextAuth configuration
│   └── prisma.ts                           # Prisma client
├── middleware.ts                           # Route protection middleware
└── types/
    └── next-auth.d.ts                      # TypeScript declarations
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `GET/POST /api/auth/[...nextauth]` - NextAuth endpoints

### Posts
- `GET /api/posts` - List all posts (with pagination)
- `POST /api/posts` - Create new post (authenticated)
- `GET /api/posts/[id]` - Get single post
- `PUT /api/posts/[id]` - Update post (authenticated, owner only)
- `DELETE /api/posts/[id]` - Delete post (authenticated, owner only)

## Key Features Implementation

### Authentication Flow
1. **Registration**: User submits name, email, password → password hashed with bcrypt → user created in database
2. **Login**: User submits credentials → verified against database → JWT token created
3. **Session Management**: NextAuth manages sessions with JWT strategy
4. **Logout**: Session terminated, user redirected

### Route Protection
- **Middleware**: Protects authoring routes, redirects unauthenticated users
- **Server-side Checks**: API endpoints verify session for protected operations
- **Client-side Guards**: Components check authentication status

### User Context
- **useAuth Hook**: Provides user, status, and error state
- **SessionProvider**: NextAuth's context for session management
- **Loading States**: Proper loading/error handling for mobile clients

## Database Schema

### Core Models
- **User**: Extended with password field for credentials auth
- **Account**: NextAuth Account model for OAuth providers
- **Session**: NextAuth Session model for database sessions
- **VerificationToken**: NextAuth token for email verification
- **Post**: Application post model with author relationship

### Relationships
- User → Posts (one-to-many)
- User → Accounts/Sessions (NextAuth relationships)
- Cascading deletes for data integrity

## Security Features

- **Password Hashing**: bcrypt with 12 salt rounds
- **CSRF Protection**: Built into NextAuth
- **Session Security**: JWT-based with configurable expiration
- **Route Protection**: Middleware-based access control
- **Input Validation**: Client and server-side validation
- **SQL Injection Prevention**: Prisma ORM parameterized queries

## Environment Configuration

**Development:**
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="development-secret-change-in-production"
```

**Production:**
```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="strong-random-secret-key"
```

## Mobile Support

- **Responsive Design**: Tailwind CSS responsive utilities
- **Loading States**: Proper loading indicators for slow connections
- **Error Handling**: User-friendly error messages
- **Touch-friendly**: Mobile-optimized form controls and navigation

## Development Notes

### Adding New Features
1. **Database Changes**: Update Prisma schema and run migrations
2. **API Routes**: Add new endpoints in `src/app/api/`
3. **UI Components**: Create components in `src/components/`
4. **Pages**: Add pages in `src/app/`
5. **Middleware**: Update route protection as needed

### Common Patterns
- **Server Components**: Use for data fetching and initial page rendering
- **Client Components**: Use for interactive features requiring state
- **Protected APIs**: Always verify session before allowing operations
- **Error Boundaries**: Wrap async operations in try/catch blocks

## Troubleshooting

**Database Issues:**
- Reset: `npx prisma migrate reset`
- Studio: `npx prisma studio`

**Auth Issues:**
- Clear browser cookies/storage
- Check NEXTAUTH_SECRET is set
- Verify NEXTAUTH_URL matches your domain

**Build Issues:**
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - feel free to use this as a starting point for your projects.