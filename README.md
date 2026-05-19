# Boomer Scam Checker

Boomer Scam Checker is a one-page Vite, React, TypeScript, and Tailwind app that helps older adults privately check a suspicious text, email, or social media message for common scam red flags before they click, reply, send money, or share personal information.

## What It Does

- Lets a user paste a suspicious message.
- Lets a user check simple warning signs.
- Uses deterministic browser-only scoring to show one of three cautious results: Looks Safe, Be Careful, or Likely Scam.
- Shows a risk score, reasons, and next steps.
- Keeps language cautious and focused on pausing before acting.

## What It Does Not Do

- It does not prove whether a message is safe or a scam.
- It does not scan links.
- It does not use a backend, fake API, Firebase, OpenAI, or any AI API.
- It does not use analytics, login, payments, dashboards, social features, or scam databases.
- It does not upload, save, or send message text anywhere.

## Privacy Note

All checking happens locally in the browser. The message text is not uploaded, saved, stored, analyzed by a server, or sent to any third-party service.

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Type Check

```bash
npm run typecheck
```

## Safety Disclaimer

This tool is a guide and cannot guarantee whether something is safe or a scam. If a message asks for money, gift cards, passwords, login codes, bank information, or personal information, pause before acting and verify through a known phone number or official website.
