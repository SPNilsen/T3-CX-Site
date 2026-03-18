# CX Intelligence Hub

## Overview

A full-stack blog platform focused on Customer Experience (CX), Contact Center technology, and Intelligent Enterprise (Collaboration) topics. Features a dark glassmorphism UI with frosted glass aesthetic, local JWT authentication with role-based access control, and analytics tracking.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Frontend**: React 18 + Vite, Tailwind CSS v4
- **Auth**: JWT (bcryptjs + jsonwebtoken)
- **Charts**: Recharts
- **Animation**: Framer Motion
- **Forms**: react-hook-form + zod

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server (port 8080, routes at /api)
│   └── cx-blog/            # React + Vite frontend (port 21689, serves at /)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/
│   └── src/seed.ts         # Database seed script
└── ...
```

## User Accounts (seeded)

- **Author**: sean.nilsen.consulting@gmail.com / pass123 (role: author)
- **Admin**: sean.nilsen@trace3.com / pass123 (role: admin)
- Members can self-register via the Join Hub page

## Roles

- **admin**: Full access, user management, site analytics
- **author**: Can create and manage posts
- **member**: Can read posts, leave comments, have a profile page

## Pages

### Public
- `/` — Hero landing page with featured posts
- `/posts` — Blog post library with category filter (CX / Intelligent Enterprise) and search
- `/posts/:slug` — Full blog post with comments
- `/about` — About page
- `/login` — Email/password login
- `/register` — Member signup

### Protected (requires login)
- `/dashboard` — Profile landing: stats cards (posts, views, clicks, comments), activity chart, recent posts
- `/profile/edit` — Edit profile and change password
- `/admin` — Admin panel with user management and site analytics
- `/posts/new` — Create new blog post
- `/posts/:id/edit` — Edit existing post

## Blog Post Categories

- **cx**: Contact Center, Customer Experience, Cisco Webex Contact Center, NICE CXone, Genesys
- **intelligent-enterprise**: Webex Calling, Microsoft Teams, Video conferencing, Smart buildings, Wearables

## API Routes

All routes prefixed with `/api`:
- `GET/POST /auth/login` — Login
- `POST /auth/register` — Member registration
- `GET /auth/me` — Current user
- `GET /posts` — List posts (public, supports category/search/authorId filters)
- `POST /posts` — Create post (author/admin)
- `GET /posts/slug/:slug` — Get post by slug
- `GET /posts/:id`, `PUT /posts/:id`, `DELETE /posts/:id`
- `GET /users/:id` — User profile with stats and recent posts
- `PUT /users/:id/profile` — Update profile
- `PUT /users/:id/password` — Change password
- `POST /analytics/pageview` — Track page view
- `POST /analytics/click` — Track click event
- `GET /analytics/site` — Site analytics (admin only)
- `GET/POST /comments` — Post comments

## Analytics

Frontend tracks page views and clicks using:
- `POST /api/analytics/pageview` with path, postId (if on post), userId (if logged in), sessionId
- `POST /api/analytics/click` with elementType, path, etc.
- Session IDs generated with `uuid` and stored in `sessionStorage`

## Running Commands

- `pnpm --filter @workspace/scripts run seed` — Seed database with users and 10 blog posts
- `pnpm --filter @workspace/db run push` — Push schema changes to DB
- `pnpm --filter @workspace/api-spec run codegen` — Regenerate API client from OpenAPI spec
