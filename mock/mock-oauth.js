import express from "express";

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Hard-coded test creds (deterministic)
const CLIENT_ID = process.env.CLIENT_ID ?? "test-client";
const CLIENT_SECRET = process.env.CLIENT_SECRET ?? "test-secret";
const ACCESS_TOKEN = process.env.ACCESS_TOKEN ?? "fake-access-token";

// 1) OAuth token endpoint (client_credentials)
app.post("/oauth/token", (req, res) => {
  const { grant_type, client_id, client_secret, scope } = req.body;

  if (grant_type !== "client_credentials") {
    return res.status(400).json({
      error: "unsupported_grant_type",
      error_description: "Use grant_type=client_credentials",
    });
  }

  if (client_id !== CLIENT_ID || client_secret !== CLIENT_SECRET) {
    return res.status(401).json({
      error: "invalid_client",
      error_description: "Bad client_id/client_secret",
    });
  }

  // Deterministic response
  res.json({
    access_token: ACCESS_TOKEN,
    token_type: "Bearer",
    expires_in: 3600,
    scope: scope ?? "read write",
  });
});

// 2) Protected endpoint (to test your app adds Authorization header)
app.get("/api/ping", (req, res) => {
  const auth = req.headers.authorization ?? "";
  if (auth !== `Bearer ${ACCESS_TOKEN}`) {
    return res.status(401).json({
      error: "invalid_token",
      error_description: "Missing/incorrect Bearer token",
      got: auth,
    });
  }
  res.json({ ok: true, message: "pong" });
});

const port = Number(process.env.PORT ?? 9000);
app.listen(port, () => console.log(`Mock OAuth running on http://localhost:${port}`));
