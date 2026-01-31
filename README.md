# Simple Node.js Site

This is a minimal Node.js website that serves one endpoint and returns a simple HTML response.

## Files
- `server.js` - minimal HTTP server (no dependencies)
- `package.json` - start script

## Run locally

1. Ensure you have Node.js installed (v12+).
2. Start the server:
```bash
npm start
```
3. Open your browser and go to: `http://localhost:3000`

Or use curl:
```bash
curl http://localhost:3000
```

## Port
The server listens on port `3000` by default. To use a different port:
```bash
PORT=8080 npm start
```