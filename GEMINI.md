# Gemini Project Context: Strategy Solutions

This project is a Next.js 15 application for "Strategy Solutions," a business services platform. It features a full-stack architecture with a React-based frontend and a MySQL-backed API.

## Project Overview

- **Core Technologies:** Next.js 15 (App Router), React 19, Tailwind CSS 4, MySQL, JWT (jose/jsonwebtoken).
- **Authentication:** Custom JWT-based authentication using cookies (`auth_token`).
- **Roles:** Support for both regular users (customers) and administrators.
- **Database:** Relational data stored in MySQL, accessed via `mysql2/promise`.
- **Email Services:** Integrated with Nodemailer and Resend for transactional emails.

## Architecture

- `src/app/`: Contains the application's pages and API route handlers.
  - `src/app/api/`: Backend endpoints for authentication, service management, and orders.
  - `src/app/blank_admin/`: Admin dashboard routes.
  - `src/app/services/`: Dynamic routes for service details.
- `src/lib/`: Shared utility functions.
  - `session.js`: JWT verification and user session helpers.
  - `formSanitizer.js`: Comprehensive input validation and XSS prevention logic.
- `src/middleware.js`: Global middleware for route protection, redirecting unauthenticated users and enforcing admin-only access.
- `public/`: Static assets, including a variety of service-related images.

## Building and Running

### Key Commands

- `npm run dev`: Starts the development server with Turbopack.
- `npm run build`: Compiles the application for production.
- `npm run start`: Starts the production server after building.
- `npm run lint`: Executes ESLint to ensure code quality.

### Environment Variables

The project requires several environment variables for database connectivity and security (refer to `src/app/api/login/route.js` and `src/middleware.js`):

- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`: MySQL connection details.
- `JWT_SECRET`: Secret key for signing and verifying tokens.
- `JWT_EXPIRES_IN`: Expiration duration for JWT tokens.

## Development Conventions

### Security & Sanitization
All user-provided input MUST be sanitized and validated using the utilities in `src/lib/formSanitizer.js`. This includes:
- `sanitizeText(input)`: Trims and escapes HTML entities.
- `validateEmail(email)`, `validatePassword(password)`, etc.: Specific validators for common fields.
- `sanitizeFormData(object)`: Recursive sanitization for entire form objects.

### Database Access
- Currently, database connections are managed within individual API routes (e.g., `src/app/api/get_services/route.js`).
- Prefer using a connection pool for high-traffic routes as seen in `src/app/api/login/route.js`.

### Authentication
- Route protection is handled centrally in `src/middleware.js`.
- Use `verifyUser()` from `src/lib/session.js` to retrieve the current user's payload in Server Components or API routes.

### Styling
- The project uses **Tailwind CSS 4**. Follow utility-first CSS patterns and maintain consistency with the existing CSS modules in `src/app/`.
