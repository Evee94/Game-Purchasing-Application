## Structure

- `backend/` contains the Laravel API.
- `frontend/` contains the Vue + Vite SPA.

## Backend setup

1. `cd backend`
2. `composer install`
3. Copy `.env.example` to `.env`
4. `php artisan key:generate`
5. Import `game_store.sql` into MySQL
6. `php artisan storage:link`
7. `php artisan serve`

## Frontend setup

1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. `npm run dev`

The frontend dev server proxies `/api`, `/sanctum`, and `/storage` to the Laravel backend by default.

## User Accounts

Admin: `admin@example.com` / `password123`

Developers: `naughtydog@dev.com`, `fromsoftware@dev.com`, `rockstar@dev.com` / `dev123456`

Developer: `vincent@example.com` / `Dev!123456`

Regular users: `john@example.com`, `jane@example.com`, `mike@example.com` / `user123456`


