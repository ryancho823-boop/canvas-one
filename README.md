# One — Canvas grade dashboard

A gunn.one-style grade dashboard, rebuilt for Canvas instead of Schoology.

## Why this needs to be deployed (not just opened as a file)

Canvas's API does not send CORS headers, so a browser page cannot call your
Canvas instance's API directly from client-side JavaScript, no matter what
token you use. This project works around that with a small Next.js server:
your browser calls this app's own `/api/canvas/*` routes (same origin, no
CORS issue), and those routes call Canvas server-to-server, which has no
CORS restriction at all.

## Scope

- **Canvas only**, for both assignments and grades. PowerSchool was dropped:
  its API requires OAuth client credentials issued by district IT, which
  normal student/parent portal logins don't have.
- Includes a what-if grade calculator per course (edit any assignment score
  to see a hypothetical grade recompute).
- Color theme picker on the landing page, matching gunn.one's style.

## Setup

```
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying so you can actually use it day to day

The easiest free option is Vercel:

1. Push this folder to a GitHub repo.
2. Go to vercel.com, "New Project", import that repo.
3. Deploy — no environment variables are needed, since the Canvas domain
   and token are entered by you in the browser each session.

## Getting your Canvas access token

In Canvas: Account → Settings → scroll to "Approved Integrations" → "New
Access Token". Copy the token immediately (Canvas only shows it once).

## Security notes

- Your Canvas token is stored only in `sessionStorage` in your browser
  (cleared when you close the tab) and sent only to your own deployment's
  server. It is never written to a database or logged.
- Because you enter the token yourself each session, anyone who deploys
  this and uses it is trusting their own token to their own server — treat
  a deployed instance the same as you'd treat any personal script that
  holds a Canvas token.
- If you want the token to persist across visits instead of re-entering it,
  you'd need to add a database and real auth — this MVP intentionally
  keeps things stateless and simple.

## What's not built yet

- Historical grade trend charts
- Multiple grading periods / semesters selector
- Mobile-specific layout polish
