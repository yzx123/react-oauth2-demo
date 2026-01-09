# React GitHub OAuth2 Demo

A simple React application integrated with GitHub OAuth 2.0 for user authentication.

## How to Run the Project

### Prerequisites

- Node.js (v18+ recommended) installed on your machine
- A GitHub account (to create OAuth App credentials)

### Step 1: Start the Backend Server

```bash
# Navigate to the server directory
cd react-oauth2-demo/server

# Run the server (Node.js)
node ./index.js
```

### Step 2: Start the React Frontend

```bash
# Navigate back to the root project directory
cd react-oauth2-demo

# Install dependencies (first run only)
npm install

# Run the development server
npm run dev
```

- The frontend will be accessible at http://localhost:5173.

## Authentication Approach Explanation

- This project implements GitHub OAuth 2.0 Authorization Code Flow for user authentication, with a React frontend and Node.js backend:
  Core Flow
- Initiate Auth: The React frontend redirects users to GitHub's official authorization page (using the GitHub OAuth App Client ID).
- Code: After the user logs in to GitHub and grants permission, GitHub redirects back to the pre-configured callback URL (e.g., /auth/github/callback) with a temporary authorization code.
- Token Exchange (Backend): The frontend sends this code to the Node.js backend, which securely exchanges the code for an access_token (using GitHub Client ID + Client Secret—Secret is never exposed to the frontend).
- User Info & Login State: The backend uses the access_token to fetch the user's GitHub profile (username, avatar, email, etc.), then returns the user info to the frontend. The frontend stores the access_token and user info (e.g., in localStorage) to maintain login state.

## Tradeoffs and Improvements (With More Time)

### Current Tradeoffs

1. Security: Tokens stored in regular cookies (lacking `httpOnly`/`Secure`/`SameSite` attributes), vulnerable to XSS/CSRF attacks;
2. UX: No token expiration handling (causes sudden login invalidation), error prompts only via `alert`, no loading state feedback;
3. Testing: No unit/integration tests, code changes prone to login function regressions;
4. Extensibility: GitHub OAuth logic is hardcoded, making it difficult to extend multi-providers or adjust configurations.

### Improvements

1. Security: Add `httpOnly`/`Secure`/`SameSite` attributes to cookies; introduce `state` parameter in OAuth flow to prevent CSRF;
2. UX: Implement automatic token refresh; replace `alert` with toast notifications; add login loading states;
3. Testing: Supplement tests for frontend components (login button/callback logic) and backend APIs (token exchange);
4. Extensibility: Abstract OAuth logic into generic Hooks/components; manage provider parameters (Client ID/scopes, etc.) via configuration.
