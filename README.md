# Link-in-Bio Page with Admin Dashboard

A single-page, responsive "link-in-bio" tool that allows users to manage their social/profile links through a simple password-protected admin area.

## Core Features
- **Public Page (`/`)**: Displays profile picture, name, bio, and clickable links.
- **Admin Dashboard (`/admin`)**: Secure login to manage links (Add/Edit/Delete).
- **Responsive Design**: Optimized for mobile and desktop.
- **Click Tracking**: (Optional) Basic tracking for link clicks.

## Tech Stack
- **Backend**: Node.js + Express
- **Database**: SQLite
- **Frontend**: Vanilla HTML/CSS/JS
- **Auth**: Express-session

## Getting Started
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Set up your `.env` file based on `.env.example`.
4. Start the server with `npm start`.

## Development
- Run `npm run dev` to start the server with **nodemon** (auto-restarts on file changes).

## Testing
- Run `npx jest` to execute all unit tests.
- Tests are located in the `/tests` directory.
