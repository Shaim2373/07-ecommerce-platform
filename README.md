# Commerce Studio

A small full-stack commerce catalogue demo built with Node.js and vanilla HTML/CSS/JavaScript.

## Features
- Responsive product-management dashboard
- Product create, list, search, and delete operations
- REST API with input validation and JSON file persistence
- Health-check endpoint at `/api/health`
- Safe text rendering for user-entered product fields
- Automated Node.js tests and GitHub Actions CI

## Requirements
- Node.js 20 or later
- npm

## Run locally
```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

## API
- `GET /api/health`
- `GET /api/products?q=search-term`
- `GET /api/products/:id`
- `POST /api/products` with JSON: `{"name":"Notebook","category":"Stationery","price":4.5}`
- `PATCH /api/products/:id`
- `DELETE /api/products/:id`

Records are stored in the local `data/` directory. This is a portfolio learning project, not a production payment or checkout platform. It does not process real payments or manage customer orders.

## Security and deployment notes
The demo has no authentication or authorization. Do not expose it publicly with sensitive data. Use a managed database, authentication, rate limiting, and deployment-specific security controls before production use.

## Tech
Node.js · HTTP · HTML5 · CSS3 · Vanilla JavaScript · Node test runner

## License
MIT
