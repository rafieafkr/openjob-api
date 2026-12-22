# OpenJob API

RESTful API for managing job listings, companies, categories, job applications, bookmarks, and user authentication. Built with Express.js, PostgreSQL, and ES Modules.

## Tech Stack

- Node.js (ES Modules)
- Express.js 4
- PostgreSQL (`pg`)
- `node-pg-migrate` for database migrations
- Joi for request validation
- JWT (`jsonwebtoken`) and `bcrypt` for authentication
- `nanoid` for record IDs
- `dotenv` and `nodemon`

## Project Structure

```text
openjob-api/
├── migrations/
└── src/
    ├── exceptions/
    ├── middlewares/
    │   ├── auth.js
    │   ├── error-handler.js
    │   └── validate.js
    ├── routes/
    │   └── index.js
    ├── security/
    │   └── token-manager.js
    ├── server/
    │   └── index.js
    ├── services/
    │   ├── applications/
    │   ├── authentications/
    │   ├── bookmarks/
    │   ├── categories/
    │   ├── companies/
    │   ├── jobs/
    │   ├── profile/
    │   └── users/
    ├── utils/
    │   └── pool.js
    └── server.js
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:

   ```env
   HOST=localhost
   PORT=3000

   PGUSER=postgres
   PGPASSWORD=your_password
   PGDATABASE=openjob
   PGHOST=localhost
   PGPORT=5432

   ACCESS_TOKEN_KEY=your_access_token_secret
   REFRESH_TOKEN_KEY=your_refresh_token_secret
   ```

3. Make sure the PostgreSQL database exists, then run migrations:

   ```bash
   npm run migrate:up
   ```

   To roll back migrations:

   ```bash
   npm run migrate:down
   ```

4. Start the server:

   ```bash
   # Development
   npm run start:dev

   # Production
   npm start
   ```

## Authentication

Protected endpoints require a Bearer access token in the `Authorization` header:

```text
Authorization: Bearer <access_token>
```

- Access tokens contain the user `id` claim and expire after `3h`.
- Refresh tokens are signed with `REFRESH_TOKEN_KEY` and stored in the `authentications` table (linked to `users.id` with `ON DELETE CASCADE`).

## API Endpoints

### Public

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/users` | Register a new user |
| `GET` | `/users/:id` | Get user profile by ID |
| `POST` | `/authentications` | Log in and issue access and refresh tokens |
| `PUT` | `/authentications` | Refresh an access token |
| `GET` | `/companies` | List all companies |
| `GET` | `/companies/:id` | Get company detail |
| `GET` | `/categories` | List all categories |
| `GET` | `/categories/:id` | Get category detail |
| `GET` | `/jobs` | List all jobs (supports `?title=` and `?company-name=`) |
| `GET` | `/jobs/:id` | Get job detail |
| `GET` | `/jobs/company/:companyId` | List jobs by company |
| `GET` | `/jobs/category/:categoryId` | List jobs by category |

### Protected

| Method | Endpoint | Description |
| --- | --- | --- |
| `DELETE` | `/authentications` | Log out (revoke refresh token) |
| `GET` | `/profile` | Get the logged-in user profile |
| `GET` | `/profile/applications` | Get the logged-in user's applications |
| `GET` | `/profile/bookmarks` | Get the logged-in user's bookmarks |
| `POST` | `/companies` | Create a company |
| `PUT` | `/companies/:id` | Update a company |
| `DELETE` | `/companies/:id` | Delete a company |
| `POST` | `/categories` | Create a category |
| `PUT` | `/categories/:id` | Update a category |
| `DELETE` | `/categories/:id` | Delete a category |
| `POST` | `/jobs` | Create a job |
| `PUT` | `/jobs/:id` | Update a job |
| `DELETE` | `/jobs/:id` | Delete a job |
| `POST` | `/applications` | Apply for a job |
| `GET` | `/applications` | List all applications |
| `GET` | `/applications/:id` | Get application detail |
| `GET` | `/applications/user/:userId` | List applications by user |
| `GET` | `/applications/job/:jobId` | List applications by job |
| `PUT` | `/applications/:id` | Update application status |
| `DELETE` | `/applications/:id` | Delete an application |
| `POST` | `/jobs/:jobId/bookmark` | Bookmark a job |
| `GET` | `/jobs/:jobId/bookmark/:id` | Get bookmark detail |
| `DELETE` | `/jobs/:jobId/bookmark` | Remove a bookmark |
| `GET` | `/bookmarks` | List all bookmarks for the logged-in user |

## Database Tables

- `users` (`email` unique constraint)
- `authentications` (`token` PK, `user_id` FK to `users`)
- `companies`
- `categories`
- `jobs` (`company_id` FK to `companies`, `category_id` FK to `categories`)
- `applications` (`user_id` FK to `users`, `job_id` FK to `jobs`)
- `bookmarks` (`user_id` FK to `users`, `job_id` FK to `jobs`, unique `(user_id, job_id)`)
