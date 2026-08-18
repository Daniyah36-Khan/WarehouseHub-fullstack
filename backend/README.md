# WarehouseHub Backend

Node.js + Express + Sequelize + PostgreSQL backend that powers login/signup
for the WarehouseHub frontend.

## Setup

1. Make sure PostgreSQL is running locally and a database matching `DB_NAME`
   in `.env` exists (create it with `createdb technodevs37` or via pgAdmin).
2. Install dependencies:
   ```
   npm install
   ```
3. Start the dev server (auto-restarts on changes):
   ```
   npm run dev
   ```
   The server listens on `http://localhost:5000` and syncs the `Users`
   table automatically on boot.

## Endpoints

| Method | Endpoint          | Body                          | Notes                     |
|--------|-------------------|--------------------------------|----------------------------|
| POST   | /api/register     | `{ name, email, password }`   | Creates a user, returns a JWT |
| POST   | /api/login        | `{ email, password }`         | Returns a JWT               |
| POST   | /api/logout       | —                              | Stateless, just for symmetry |
| GET    | /api/user/:id     | — (needs `Authorization: Bearer <token>`) | Fetch a single user |

## Notes

- `.env` holds real credentials — it's gitignored, don't commit it.
- Passwords are hashed with bcrypt before being stored.
