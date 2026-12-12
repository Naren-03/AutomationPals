# AutomationPals

AutomationPals is a responsive, single-page website for an AI agent and n8n workflow automation studio. It includes a server-side contact form endpoint and uses a small Express server to serve the Vite app in development and production.

## Features

- Services, solutions, workflow process, technology stack, team, and contact sections
- Responsive navigation and persistent light/dark theme selection
- Filterable automation solution examples
- Contact form with validation, spam honeypot, and per-IP rate limiting
- Optional Gmail SMTP delivery through the server-side contact endpoint

## Technology

- React and TypeScript
- Vite and Tailwind CSS
- Express
- Nodemailer for contact email delivery

## Requirements

- Node.js 22.12 or newer
- Bun or npm

The repository includes `bun.lock`, so Bun is the preferred package manager.

## Run locally

Install dependencies:

```powershell
bun install
```

Or, if using npm on this dependency set:

```powershell
npm install --legacy-peer-deps --no-package-lock
```

Start the development server:

```powershell
npm run dev
```

Open <http://localhost:3000>. The Express server hosts the Vite development app and the `/api/contact` endpoint.

## Contact email setup

The website can run without email credentials, but contact form messages will not be delivered until SMTP is configured.

1. Copy `.env.example` to `.env`.
2. Set the following values:
   - `GMAIL_SMTP_USER`: Gmail sender address
   - `GMAIL_SMTP_APP_PASSWORD`: Gmail App Password, not your account password
   - `CONTACT_RECIPIENT_EMAIL`: destination inbox; optional if the default recipient is suitable
3. Restart the development server and submit a test inquiry.

Keep `.env` private and never commit it. The `.gitignore` already excludes it.

`GEMINI_API_KEY` and `APP_URL` are present in the example for the Google AI Studio environment. The current application source does not call the Gemini API, so these values are not needed to run the local website.

## Checks and scripts

```powershell
npm run lint
npm exec -- tsx --test server/contactHandler.test.ts src/utils/contact.test.ts src/utils/solutions.test.ts src/utils/theme.test.ts
npm run build
npm run clean
```

`npm run preview` previews the built frontend. Use the Express production server below when you also need the contact API.

## Production run

Build the frontend:

```powershell
npm run build
```

Then start the Express server in production mode:

```powershell
$env:NODE_ENV = "production"
npm start
```

The server listens on port `3000` by default. Set the `PORT` environment variable to use a different port.

## Project structure

```text
public/
  assets/images/       Logo and team portraits
  favicon.ico
server/
  contactHandler.ts    Contact validation, rate limiting, and email delivery
  contactHandler.test.ts
src/
  components/          Page sections and navigation
  data/siteConfig.ts   Branding, section copy, links, and team details
  utils/               Contact, solution, and theme helpers with tests
  App.tsx
  index.css
  main.tsx
server.ts              Express and Vite application entry point
index.html
metadata.json          Google AI Studio app metadata
```

## Configuration notes

- Update site copy, contact details, and team information in `src/data/siteConfig.ts`.
- Static images are stored in `public/assets/images` and referenced by paths in `siteConfig.ts`.
- The contact endpoint is `POST /api/contact`.
- The production build is written to `dist/`. Run `npm run build` to recreate it after `npm run clean`.
