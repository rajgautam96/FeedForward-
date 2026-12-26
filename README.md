# FeedForward
A food-rescue coordination platform connecting donors, NGOs and volunteer collectors. Original warm cream, cocoa and golden-yellow editorial theme, with responsive photography-led design.

## Architecture
- `frontend/`: React 19, Vite, Lucide icons, responsive CSS; API client and browser-local workspace when no backend is configured.
- `backend/`: Java 21, Spring Boot 3.5, Spring Data JPA, MySQL, Bean Validation, BCrypt, hashed bearer sessions.
- `compose.yaml`: MySQL and backend Docker services.
- `backend/src/test/`: HTTP integration test covering role restrictions and pickup transitions (H2 test database).

The connected workspace supports registration/login/logout, donor publishing, available-food search and category filtering, map links, claim/collect/deliver transitions, and periodic updates. Claiming is transactional and locked to prevent two collectors taking the same donation. The advisor uses an OpenAI API model when configured and otherwise returns a clearly labeled offline checklist. It does not establish food safety or verify NGOs.

## Run locally
1. Copy `.env.example` to `.env` and set unique DB_PASSWORD and MYSQL_ROOT_PASSWORD values. Optionally set OPENAI_API_KEY and model. Never commit secrets.
2. Run `docker compose up --build` from the repository root (requires Docker). Backend health: `http://localhost:8080/api/health`.
3. Copy `frontend/.env.example` to `frontend/.env.local`; set `VITE_API_URL=http://localhost:8080`.
4. In frontend: `npm ci && npm run dev`. Create a DONOR account to post. Sign in as NGO or VOLUNTEER in a separate browser to claim and update pickup.
5. Run backend tests: `cd backend && mvn test`. Frontend build: `cd frontend && npm ci && npm run build`.

## API
| Route | Method | Access |
|---|---|---|
| /api/health | GET | public |
| /api/auth/register, /login, /logout | POST | account/session |
| /api/donations | GET | public listings |
| /api/donations | POST | DONOR |
| /api/donations/{id}/status | PATCH | assigned recipient/volunteer |
| /api/ai/advice | POST | authenticated |

## Deploy
Set the Vercel project root to `frontend`, Framework Vite, install `npm ci`, build `npm run build`, output `dist`. Without VITE_API_URL the public site is a browser-local workspace with sample listings; it is not a connected multi-user service. To go live with shared data, host the Dockerized Spring Boot service on a persistent Java-compatible host, provision MySQL, set DB and AI environment variables, configure ALLOWED_ORIGINS with the exact frontend URL, then set VITE_API_URL in Vercel and redeploy. HTTPS required in production. Do not publish personal pickup addresses; use business or agreed public pickup locations.

## Before a production launch
Add verified organizations and operator moderation, rate limits, account email verification, password-reset and session-expiry cleanup, managed database migrations/backups and monitoring; review local food handling and donation requirements. Maps are external location-search links, not vehicle GPS tracking. The photos are illustrative stock photography, not actual donations or FeedForward partners.

## Photography
Illustrative photos from Pexels:
- [Community food preparation](https://www.pexels.com/photo/people-preparing-food-rations-in-the-box-6590928/) — cottonbro studio
- [Volunteers carrying relief goods](https://www.pexels.com/photo/men-volunteers-carrying-boxes-with-relief-goods-6646869/) — RDNE Stock project
- [Fresh produce](https://www.pexels.com/photo/fresh-assortment-of-vegetables-in-wooden-crate-29850889/)
- [Fresh baked bread](https://www.pexels.com/photo/freshly-baked-bread-loaves-on-shelves-in-bakery-31024936/) — Viktors Duks
- [Cooked meal](https://www.pexels.com/photo/a-meal-on-a-plate-9218753/)
