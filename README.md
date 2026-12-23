# Parth Poriya · Portfolio

A responsive React and TypeScript portfolio with a Vite build, Tailwind CSS, Motion, Lucide icons and a small Express server. Geist Sans, Inter and Geist Mono are bundled with the site.

## Theme

Use the sun or moon in the header to switch themes. The site follows the device preference until a visitor chooses a theme. The choice is stored locally under `portfolio-theme` and synced across tabs. Clearing that setting restores the device preference. Theme colors are defined at the top of `src/style.css`. The small `public/theme.js` script applies the initial theme before the first paint.

## Run locally

Use Node.js 24.5 or newer and npm. Run these commands from the project directory.

```sh
npm ci
npm run dev
```

Vite loads the contact and GitHub endpoints in development. Run the production build and tests with the following commands.

```sh
npm test
npm run build
npm start
```

The production server serves the app and both APIs on port 3000 by default. Set `PORT` to change it. Deploy the Node application (a host serving only `dist/` will lack the two API endpoints). The server needs the `server/` directory, `src/data.ts`, the production dependencies and the built `dist/` directory.

## Update the portfolio

- Edit `src/data.ts` for the profile, project details, repository and demo URLs, skills, experience and education. Use `academicPeriod` and internship `duration` for dates. A blank URL hides the link.
- The project previews in `public/` are original interface concepts. Replace them with optimized screenshots and update the corresponding alt text when available.
- Replace `public/Parth-Poriya-Resume.pdf` to update the downloadable résumé. The PDF is independent of the site data.
- The hero and other introductory copy are in `src/components/Hero.tsx` and `src/components/Sections.tsx`. The colour portrait is stored in `public/parth-poriya.png`. Replace it with a square image or update the portrait path in `src/data.ts`.
- Rebuild and restart the production server after editing content.

## Read messages

Contact form submissions are sent by email via the [Resend](https://resend.com) HTTPS API. The server validates the fields, limits submissions to five per minute per client IP per process, sets `reply_to` to the sender's email address and returns success after Resend accepts the email.

Set these environment variables on your host (and locally when testing the form, e.g. via `.env`, which is ignored by Git):

- `RESEND_API_KEY`: your Resend API key.
- `CONTACT_TO_EMAIL`: the inbox that receives messages. Without a custom domain in Resend, this must be the email address registered to your Resend account.
- `RESEND_FROM_EMAIL` *(optional)*: verified sender address. Defaults to `Portfolio Contact <onboarding@resend.dev>`.

If running behind a reverse proxy, configure IP handling for that specific trusted proxy or apply per-client limits there. By default, requests from a shared proxy use the same server-side rate limit.

## LeetCode and GitHub activity

Set `leetcodeUsername` and `username` in `src/data.ts` for LeetCode and GitHub respectively. The server extracts accepted problem counts by difficulty, the longest streak and day-by-day submissions from the public LeetCode profile. The calendar covers the 365 UTC days ending on the profile data date. Each cell represents zero, one, two, three or four or more submissions. Select a day for its exact count. Keyboard users can tab to the calendar and use the arrow keys, Home and End.

Recent development activity uses GitHub's public Events API. Identical event types for one repository on the same UTC day are grouped together. Data is cached for 15 minutes, with a shorter retry interval on failure.

Run `npm run snapshot` before building to refresh the verified fallback in `public/activity.json`. The page shows the saved activity immediately while fresh data loads. If either service is unavailable, it keeps that service’s saved data and dates. A username mismatch disables the corresponding fallback.
