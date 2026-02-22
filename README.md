# Kube Credential

A credential issuance and verification system built with microservices architecture using Node.js, React, and MongoDB.

## Architecture

The app has 3 services and a database, all running in Docker:

- **Frontend** (port 80) — React app served by an Express server. Calls the backend APIs directly.
- **Issuance Service** (port 3001) — handles creating and storing new credentials.
- **Verification Service** (port 3002) — handles verifying if a credential exists.
- **MongoDB** (port 27017) — shared database used by both backend services.

The frontend calls the issuance and verification services directly from the browser (CORS is enabled on both backends).

## Project Structure

```
kube-credential/
├── frontend/                  # React app
│   ├── src/
│   │   ├── App.tsx
│   │   ├── pages/
│   │   └── services/api.ts
│   ├── server.js              # serves the built React files
│   └── Dockerfile
├── services/
│   ├── issuance/              # issues credentials
│   │   ├── src/
│   │   └── Dockerfile
│   └── verification/          # verifies credentials
│       ├── src/
│       └── Dockerfile
├── docker-compose.yaml
└── README.md
```

## Tech Stack

- **Frontend** — React, TypeScript, Vite
- **Backend** — Node.js, Express, TypeScript
- **Database** — MongoDB with Mongoose
- **Containers** — Docker, Docker Compose

## How to Run

Make sure Docker Desktop is installed and running.

```bash
docker-compose up --build
```

Open http://localhost in the browser. To stop:

```bash
docker-compose down
```

## API

### Issue a credential

**POST** `http://localhost:3001/api/credentials/issue`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "type": "certificate",
  "data": { "course": "Kubernetes 101", "grade": "A" }
}
```

If the same credential is submitted again, it returns the existing one instead of creating a duplicate.

### Verify a credential

**POST** `http://localhost:3002/api/credentials/verify`

By ID:
```json
{ "credentialId": "uuid-here" }
```

By payload (re-hashes and looks up):
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "type": "certificate",
  "data": { "course": "Kubernetes 101", "grade": "A" }
}
```

### Health check

Both services have `GET /api/credentials/health`.

## How It Works

1. When a credential is issued, the payload is hashed using SHA-256 (via Node's `crypto` module)
2. The hash and credential data are stored in MongoDB
3. If the same payload is submitted again, the hash matches and the existing credential is returned
4. Verification can be done by credential ID or by re-hashing the original payload

## Assumptions

- No authentication
- Both services share the same MongoDB database
- Credential uniqueness is based on SHA-256 hash of the full payload
- Worker IDs use container hostname to track which instance handled the request
