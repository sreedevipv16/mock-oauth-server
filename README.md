# Mock OAuth Server

A minimal OAuth 2.0 mock server for local development and testing. It implements the **client credentials** grant and a protected API endpoint so you can verify token acquisition and usage.

## Features

- **Token endpoint** – `POST /oauth/token` (client credentials grant)
- **Protected endpoint** – `GET /api/ping` (requires Bearer token)
- Configurable via environment variables or built-in test defaults

## Prerequisites

- Node.js (v18+ recommended)

## Setup

```bash
npm install
```

## Running the server

```bash
node mock/mock-oauth.js
```

Or with a custom port:

```bash
PORT=3000 node mock/mock-oauth.js
```

By default the server runs at **http://localhost:9000**.

## Environment variables

| Variable        | Default           | Description                    |
|----------------|-------------------|--------------------------------|
| `PORT`         | `9000`            | Server port                    |
| `CLIENT_ID`    | `test-client`     | Accepted OAuth client ID       |
| `CLIENT_SECRET`| `test-secret`     | Accepted OAuth client secret   |
| `ACCESS_TOKEN` | `fake-access-token` | Token returned to clients  |

## Usage

### 1. Get an access token

```bash
curl -X POST http://localhost:9000/oauth/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials" \
  -d "client_id=test-client" \
  -d "client_secret=test-secret" \
  -d "scope=read write"
```

**Example response:**

```json
{
  "access_token": "fake-access-token",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "read write"
}
```

### 2. Call the protected endpoint

```bash
curl -H "Authorization: Bearer fake-access-token" http://localhost:9000/api/ping
```

**Example response:**

```json
{
  "ok": true,
  "message": "pong"
}
```

## License

ISC
