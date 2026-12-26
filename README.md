# Company CMS: Frontend

The website and admin dashboard for Ebtikar AI.
Built with **React**, **Vite** and **React Router**.

It talks to the API in the separate `company-cms-backend` repository.

## Pages

**Website (everyone)**
- Home, About and Services, loaded from the API
- Contact form that saves messages in the database

**Dashboard (logged-in people)**
- My profile and Change password, for every account
- Overview, Services, Website content, Messages and Users, for admins only

**Other**
- Log in
- Set password, opened from the invite email

## Requirements

- Node.js 20 or newer
- The backend running on http://localhost:8000

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

To log in, create an admin first with `python create_admin.py` in the backend.

## How it connects to the API

- All requests go through `src/api.js`. It adds the token to every request.
- After login, the token is saved in `localStorage`.
- If the API answers **401** (the token expired or is not valid), the token is removed and you go back to the login page.
- The dashboard asks the API who you are (`/users/me`) before it opens.
- Hiding admin links is only for a clean interface. The real protection is in the backend.

## Project structure

```
src/
  api.js         All calls to the backend
  App.jsx        All the routes
  website/       Public website: pages and components (Navbar, Footer)
  dashboard/     Dashboard: pages and components (Sidebar, guards)
```