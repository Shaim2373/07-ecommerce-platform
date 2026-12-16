# REST API

Base URL: `http://localhost:3000`

- `GET /api/health` health check
- `GET /api/products?q=term` list/search
- `GET /api/products/:id` retrieve one
- `POST /api/products` create; required fields: `name`, `category`, `price`
- `PATCH /api/products/:id` partial update
- `DELETE /api/products/:id` delete

Run `npm start` and `npm test`. Data persists in a local JSON file under `data/`. This is a development API: authentication, authorization, rate limiting, and production database support are not implemented yet. Do not expose it publicly as-is.
