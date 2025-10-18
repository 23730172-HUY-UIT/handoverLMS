Backend src layout

Recommended structure:

├── controllers/    # Express route handlers (thin), e.g. userController.js
├── models/         # Data-access helpers for complex models (optional)
├── routes/         # Express routers
├── services/       # Business logic and DB queries
├── queues/         # RabbitMQ producers/consumers
├── jobs/           # background jobs / cron
├── config/         # DB, Redis, RabbitMQ config
├── utils/          # small helpers
├── middleware/     # express middleware (auth, validation)

Notes:
- Controllers should call services. Services can either call models or use `config/db.js` directly.
- `config/db.js` is the single source of truth for DB connection (exporting `pool`).
