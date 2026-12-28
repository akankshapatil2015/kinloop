# Kinloop — signup flow

Kinloop is a fictional app for meeting people nearby and turning "we should hang out sometime" into real plans. This repository is its multi-step signup: email, a one-time verification code, profile details and location. The brand, logo and copy are original; the plans and places shown are examples.

**Live site:** https://extroverts-signup-wizard-three.vercel.app

## What it does

- **Five screens:** landing, community rules, then a four-step wizard (email → code → profile → location) and a success screen.
- **Validation** with React Hook Form and Zod: email format, an 18+ age check, a 10-digit phone number, a 200-character bio, and a city list that depends on the chosen state (changing the state clears the city).
- **One-time code input:** six boxes that accept typing or pasting, verify automatically once full, and offer a resend after a 30-second countdown.
- **Loading and error states** for every request, with field errors beside each input and toasts for request results.
- **Back navigation** keeps what was already entered.

## Try it

The verification code is currently simulated. Use **`123456`**. Two addresses trigger the error states:

- `error@test.com`: sending the code fails
- `fail@test.com`: creating the profile fails

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · React Hook Form · Zod · Sonner · Lucide

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

No environment variables are needed.

## Project structure

```text
app/                 Layout, page, global styles and favicon
components/
  brand/Logo.tsx     Kinloop logo
  landing/           Landing page
  terms/             Community rules screen
  wizard/            Wizard container, steps and success screen
  ui/                Input, Select, Spinner
lib/
  site.ts            Brand name, tagline, author
  validation.ts      Zod schemas for each step
  mockApi.ts         Simulated requests with delays and failures
data/locations.ts    States and their cities
types/signup.ts      Signup data shape
```

## Roadmap

This started as a frontend assessment and is being upgraded step by step:

- [x] Original brand, cleanup, Next.js 16
- [ ] Accessibility and form behaviour: label and error wiring, focus and a heading per step, contrast, one-time-code autofill
- [ ] A URL for each step, so Back and refresh work
- [ ] Real email verification: codes sent by email, stored hashed, with expiry and attempt limits
- [ ] Unit and end-to-end tests with CI
- [ ] Share image and metadata

## AI usage

AI assistants helped with planning, implementation ideas and review. I reviewed, tested and adapted the output, and made the final decisions on structure, design and behaviour.

## Author

Akanksha Patil · [GitHub](https://github.com/akankshapatil2015)
