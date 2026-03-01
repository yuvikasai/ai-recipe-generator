# Recipe Generator — Backend Integration

This project includes a minimal Node.js backend that accepts an uploaded image and returns a recognized food label. The frontend can send the uploaded photo to this backend to receive recipe suggestions.

## What I added
- `server.js`: Express server with `/api/recognize` endpoint.
- `package.json`: dependencies and start scripts.
- `.env.example`: environment hints.
- Frontend updated to call the backend (see `script.js`).

## Setup (local)
1. Install Node.js (v14+ recommended).
2. From the project root, install dependencies:

```bash
npm install
```

3. (Optional) To enable Google Cloud Vision labeling, set up a service account and download JSON credentials. Then set env vars:

```bash
set GOOGLE_APPLICATION_CREDENTIALS=C:\path\to\service-account.json
set USE_GOOGLE_VISION=true
```

4. Start the server:

```bash
npm start
```

5. Open `index.html` in your browser (or serve it from the same server if you prefer).

## Notes
- If Google Vision is not enabled the backend returns a mock/random recipe label.
- The backend listens on port 3000 by default and supports CORS for local development.

If you want, I can run `npm install` and start the server now. Would you like me to do that? If so, I will run the install and start steps and then test an upload from the frontend.
