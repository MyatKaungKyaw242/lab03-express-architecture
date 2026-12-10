# Lab 03 — Express.js Middleware, Modular Router & Static Files

**66-131217 Back-End Software Development — Laboratory Sheet 03**

| | |
|---|---|
| **Name** | Myat Kaung Kyaw |
| **Student ID** | b-681103013 |

A modular Express.js + TypeScript server with a custom middleware pipeline (request logger, header/payload validators, global error handler), domain-based routers built with `express.Router()`, and static file serving through `express.static()`.

## Tech Stack

Node.js (LTS) · Express.js · TypeScript · tsx · Thunder Client · Git & GitHub

## Installation & Run

```bash
# 1. Clone and install
git clone <your-repo-url>
cd lab03-express-architecture
npm install

# 2. Run in development mode (tsx, auto-reload)
npm run dev

# 3. Or build and run the compiled version
npm run build
npm start
```

The server runs at **http://localhost:3000** (set `PORT` to change it).

## Project Structure

```
lab03-express-architecture/
├── public/
│   ├── index.html              # Landing page (status, student info, endpoints)
│   └── styles.css
├── src/
│   ├── middlewares/
│   │   ├── logger.middleware.ts     # [ISO] METHOD URL -> STATUS (XX ms)
│   │   ├── validator.middleware.ts  # requireStudentHeader, validateNewItem
│   │   └── error.middleware.ts      # 4-arg globalErrorHandler
│   ├── routes/
│   │   ├── system.routes.ts         # /api/v1/system
│   │   └── items.routes.ts          # /api/v1/items
│   ├── types/
│   │   └── item.types.ts            # Item interfaces + AppError class
│   └── index.ts                     # Assembles middleware & routers
├── screenshots/                     # Verification screenshots
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Request Pipeline

```
Client Request
  → [1] express.static('public')       (serves / and /static)
  → [2] requestLoggerMiddleware
  → [3] express.json()
  → [4] /api/v1/system, /api/v1/items  (validators on POST/DELETE)
  → [5] 404 Not Found handler
  → [6] globalErrorHandler
```

## API Endpoints

| Method | Endpoint | Middleware | Success | Description |
|---|---|---|---|---|
| GET | `/` | `express.static` | 200 | Landing page (`index.html` + `styles.css`) |
| GET | `/static/index.html` | `express.static` | 200 | Same assets under the `/static` prefix |
| GET | `/api/v1/system/health` | — | 200 | Server status, `uptimeSeconds`, ISO timestamp |
| GET | `/api/v1/system/error-test` | — | 500 | Forwards `AppError('Demo server error', 500)` |
| GET | `/api/v1/items` | — | 200 | List all items |
| GET | `/api/v1/items/:id` | — | 200 / 404 | Get an item by ID |
| POST | `/api/v1/items` | `requireStudentHeader`, `validateNewItem` | 201 | Create an item |
| DELETE | `/api/v1/items/:id` | `requireStudentHeader` | 200 / 404 | Delete an item by ID |

**POST body:** `{ "name": string (length ≥ 2), "price": number (> 0) }`
**Required header for POST/DELETE:** `x-student-id`

**Error response format:**

```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Item not found",
  "path": "/api/v1/items/999",
  "timestamp": "2026-12-10T06:02:39.190Z"
}
```

## Verification Test Matrix

| Test | Request | Condition | Expected | Result |
|---|---|---|---|---|
| TC-01 | `GET /` | Web browser | 200 — `index.html` with `styles.css` | ✅ |
| TC-02 | `GET /api/v1/system/health` | No headers/body | 200 — JSON status, duration logged | ✅ |
| TC-03 | `GET /api/v1/items` | No body | 200 — Array of items | ✅ |
| TC-04 | `POST /api/v1/items` | No `x-student-id` | 401 Unauthorized | ✅ |
| TC-05 | `POST /api/v1/items` | `x-student-id: 66123456`, `{ "name": "A", "price": -10 }` | 400 Bad Request | ✅ |
| TC-06 | `POST /api/v1/items` | `x-student-id: 66123456`, `{ "name": "Mechanical Keyboard", "price": 2590 }` | 201 Created | ✅ |
| TC-07 | `GET /api/v1/system/error-test` | Trigger error | 500 — Standardized JSON | ✅ |

### Screenshots

| Test | Screenshot |
|---|---|
| TC-01 | ![TC-01](screenshots/tc-01.png) |
| TC-02 | ![TC-02](screenshots/tc-02.png) |
| TC-03 | ![TC-03](screenshots/tc-03.png) |
| TC-04 | ![TC-04](screenshots/tc-04.png) |
| TC-05 | ![TC-05](screenshots/tc-05.png) |
| TC-06 | ![TC-06](screenshots/tc-06.png) |
| TC-07 | ![TC-07](screenshots/tc-07.png) |

### Sample console log

```
Server running at http://localhost:3000
[2026-12-10T06:02:39.145Z] GET /api/v1/system/health -> 200 (1.98 ms)
[2026-12-10T06:02:39.151Z] GET /api/v1/items -> 200 (0.63 ms)
[2026-12-10T06:02:39.164Z] POST /api/v1/items -> 401 (7.93 ms)
[2026-12-10T06:02:39.171Z] POST /api/v1/items -> 400 (0.93 ms)
[2026-12-10T06:02:39.178Z] POST /api/v1/items -> 201 (0.68 ms)
[2026-12-10T06:02:39.184Z] GET /api/v1/system/error-test -> 500 (0.86 ms)
```
