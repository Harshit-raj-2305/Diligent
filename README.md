## Diligent E-commerce Monorepo

A modern, responsive single-page E-commerce app built with Next.js (frontend) and Node.js + Express (backend) with MongoDB Atlas. Includes Docker, seed data, tests, and CI.

**Repository:** [https://github.com/Harshit-raj-2305/Diligent.git](https://github.com/Harshit-raj-2305/Diligent.git)

### Tech choices
- Frontend: Next.js (App Router) with Tailwind CSS, Redux Toolkit for cart/auth
- Backend: Node.js + Express REST API
- DB: MongoDB Atlas via Mongoose
- Tests: Jest + supertest (backend), React Testing Library (frontend), Cypress (e2e)
- DevOps: Dockerfiles + docker-compose, GitHub Actions CI

### Structure
```
apps/
  web/        # Next.js frontend
  server/     # Express backend
packages/
  shared/     # (optional) shared utilities/types
```

### Quick start
1) Create `.env` files (see `.env.example` in `apps/server` and `apps/web`).
2) Install deps:
```
npm install
```
3) Start dev servers:
```
npm run dev
```
Frontend: http://localhost:3000  
Backend:  http://localhost:4000

### Scripts
- `npm run dev` – run web and server concurrently
- `npm run seed` – seed database (admin user + sample products)
- `npm test` – run workspace tests
- `npm run docker:up` – start via docker-compose
- `npm run docker:down` – stop and remove containers/volumes

### Docker
Use `docker-compose.yml` to run the stack locally including MongoDB. Configure `MONGO_URI` for Atlas or use the local Mongo container.

### CI
GitHub Actions runs install, build, and tests on push/PR.

### Postman/OpenAPI
See `apps/server/postman_collection.json` for API requests.

### TODOs / Future improvements
- Payment provider integration
- Admin order management, analytics
- Image optimization and CDN
- Internationalization (i18n)
- Email notifications on order placement


