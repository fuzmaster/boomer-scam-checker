# ClearView Design System Adaptation

Source: https://designmd.ai/chef/clearview

ClearView is an accessibility-first design system for public service applications and products where universal access is important. This project adapts the guidance for Boomer Scam Checker, a simple privacy-first safety utility for older adults and families.

## Design Goals

- Make the app calm, trustworthy, and easy to read.
- Prioritize accessibility and high contrast.
- Keep every interactive control large enough for comfortable tapping.
- Use clear labels, plain language, and visible focus states.
- Do not rely on color alone to communicate risk.

## Colors

- Surface Base: `#FFFFFF`
- Primary Blue: `#0052CC`
- Surface Highlight: `#DEEBFF`
- Success Green: `#006644`
- Warning Brown: `#974F0C`
- Error Red: `#BF2600`
- Text: `#0F172A`
- Muted Text: `#334155`
- Border: `#CBD5E1`

## Typography

ClearView recommends Lexend for headings and Open Sans for body text. This app uses system fonts to avoid external font requests and preserve the privacy-first posture.

- Headings: bold, clear, large enough for scanning.
- Body text: readable line height and practical wording.
- Buttons and labels: strong weight and direct language.

## Spacing

- Base spacing unit: 8px.
- Cards and page sections use generous spacing without crowding.
- Mobile spacing must work at 390px without horizontal scrolling.

## Components

### Buttons

- Minimum touch target: 48px by 48px.
- Primary actions use ClearView blue.
- Secondary actions use white surface, strong border, and dark text.
- Focus indicators use a visible blue ring.

### Inputs

- Inputs require visible labels.
- Text areas use high-contrast borders and clear focus states.
- Error states pair red styling with direct text.

### Result Cards

- Looks Safe uses success green.
- Be Careful uses warning brown.
- Likely Scam uses error red.
- Each result includes text, score, reasons, and next steps so color is never the only signal.

## Accessibility Rules

- Maintain strong contrast for all text.
- Keep touch targets at least 48px high.
- Use visible focus indicators on all focusable elements.
- Pair color with text and icons.
- Keep language cautious and practical.
