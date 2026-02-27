# Secure Blog Platform

A full-stack blog platform built with NestJS and Next.js. Users can register, create blog posts, and interact through likes and comments. The platform has both a private dashboard for managing posts and a public feed for reading them.

## Tech Stack

### Backend
- NestJS (v11) with TypeScript (strict mode)
- PostgreSQL as the database
- Prisma ORM (v5) for database access
- JWT authentication with Passport
- bcrypt for password hashing
- class-validator for DTO validation
- @nestjs/throttler for rate limiting

### Frontend
- Next.js 15 with App Router
- TypeScript
- Tailwind CSS for styling
- Context API for auth state management

## Project Structure

```
backend/
  src/
    auth/          - authentication (register, login, JWT guards)
    blog/          - blog CRUD operations (protected)
    comment/       - comment system
    like/          - like system
    prisma/        - database service
    public/        - public feed and blog detail endpoints
    app.module.ts  - root module with rate limiting config
    main.ts        - app entry point with CORS, validation pipe

frontend/
  src/
    app/
      blog/[slug]/ - public blog detail page
      dashboard/   - protected blog management
      feed/        - public feed page
      login/       - login page
      register/    - register page
    components/    - reusable UI components
    context/       - auth context provider
    lib/           - API helper functions
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `DATABASE_URL` in `.env` with your PostgreSQL connection string and set a strong `JWT_SECRET`.

5. Run database migrations:
   ```bash
   npx prisma migrate dev --name init
   ```

6. Start the development server:
   ```bash
   npm run start:dev
   ```

   The backend will run on `http://localhost:3001`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user profile (protected)

### Blog Management (Protected)
- `POST /api/blogs` - Create a new blog
- `GET /api/blogs` - Get all blogs for current user
- `GET /api/blogs/:id` - Get a single blog
- `PATCH /api/blogs/:id` - Update a blog
- `DELETE /api/blogs/:id` - Delete a blog

### Public
- `GET /api/public/feed?page=1&limit=10` - Get paginated feed
- `GET /api/public/blogs/:slug` - Get a published blog by slug

### Likes (Protected)
- `POST /api/blogs/:id/like` - Like a blog
- `DELETE /api/blogs/:id/like` - Unlike a blog
- `GET /api/blogs/:id/like/status` - Check like status

### Comments
- `POST /api/blogs/:id/comments` - Create a comment (protected)
- `GET /api/blogs/:id/comments` - Get comments for a blog (public)

## Database Schema

The database has four main models:

- **User** - stores user accounts with hashed passwords
- **Blog** - blog posts with unique slugs, linked to users
- **Like** - tracks likes with a unique constraint on (userId, blogId) to prevent duplicates
- **Comment** - comments on blogs, indexed by blogId and createdAt for fast queries

## How I Built It

### Backend
- I made the PrismaModule global so I don't have to import it in every module. All modules can just use PrismaService directly.
- Slugs are created automatically from the blog title. If two blogs have the same title, it adds -1, -2, etc to make the slug unique.
- I added rate limiting using @nestjs/throttler (60 requests per minute). I found this in the NestJS docs and it was pretty easy to set up.
- I used a global ValidationPipe so all the DTOs get validated automatically.
- CORS is set up to only allow requests from the frontend URL.

### Frontend
- I created a helper file (`lib/api.ts`) for all the API calls so the components don't have to deal with fetch directly. It also adds the auth token to every request.
- Auth state is managed with React Context. The token gets saved in localStorage and when the app loads it checks if there's a valid token.
- Dashboard pages redirect to login if the user isn't logged in.
- The like button waits for the API response before updating the UI.

## Tradeoffs

- I used simple page-based pagination for the feed instead of something more complex. It works fine for the current scale.
- JWT tokens are stored in localStorage. I know cookies would be more secure but localStorage was simpler to implement for now.
- Blog content is just plain text. Adding a markdown editor would be nice but wasn't the main focus.
- There's no image upload for blog posts. That would need some kind of file storage service.
- Route protection on the frontend is done client-side. Server-side middleware would be better but this works for now.

## Things I Would Change

- Add a way to refresh tokens so users don't get logged out
- Store tokens in cookies instead of localStorage for better security
- Add a text editor for writing blog posts instead of a plain textarea
- Add image upload for blog posts
- Write tests for the backend endpoints
- Add better error pages
- Make the feed page load faster with server-side rendering

## How I Would Handle More Users

- **Database**: Use a connection pool so the database doesn't get overwhelmed. Add a read-only copy of the database for read-heavy queries. Make sure all the important columns have indexes.
- **Caching**: Use something like Redis to cache the feed and popular blog posts so we don't hit the database every time.
- **Backend**: Run multiple copies of the backend behind a load balancer. Since we use JWT tokens, any server can handle any request.
- **Frontend**: Use a CDN to serve the frontend files (Vercel already does this). Cache API responses where it makes sense.
- **Search**: If we need search functionality, add full-text search in PostgreSQL or use a search service.
- **Background jobs**: For things like sending emails or generating summaries, use a job queue so the API doesn't have to wait for those to finish.
