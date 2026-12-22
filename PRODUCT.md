# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: people who have just met Michal Marek, in person or online, and want to keep the contact and get in touch. They are often on a phone, standing, a few minutes after the conversation. They read Czech or English.

Secondary: companies and recruiters who want to place Michal's role and seniority quickly.

## Product Purpose
A simple online business card at michalmarek.xyz. It says who Michal is, and it gets their contact into the visitor's hands with as little effort as possible. Success: the visitor remembers what Michal does and leaves with the contact saved.

## Positioning
Michal is a senior frontend developer and team lead who also makes their own products from idea to launch. The site is a real two-sided card, not a profile page: one object you can turn over and take with you.

## Operating Context
Opened from a spoken address, a link, or a QR code right after a meeting. The visitor either saves the contact, copies one value, opens LinkedIn, or turns the card over to see the technologies.

## Capabilities and Constraints
- One route per language (`/cs`, `/en`); the side of the card lives in the URL (`?section=tech`).
- Copy for phone and email, `tel:` and `mailto:` links, LinkedIn.
- The card turns to face the cursor and flips to its back.
- Next.js 14, Tailwind 3, hosted on Vercel; a push to `main` deploys.
- Save contact (a vCard built per language), share, and a QR code on the back. These three were chosen by the user; do not add more without asking, it has to stay a simple card.

## Brand Commitments
Confirmed by the user as must-keep:
- the turning two-sided card
- the current portrait with the bow tie (`public/images/avatar.jpg`)
- Czech and English
- a light and a dark mode
- the original look: warm cream paper, Georgia, a quiet layout. Two rounds of new directions were shown on 2026-12-22 and the user preferred the original, so refine it, do not replace it. Corners are softly rounded, buttons are pills, icon buttons are circles
- one accent only, the moss green taken from the garden in the portrait

## Evidence on Hand
Contact facts already on the card: name, city, phone, email, LinkedIn.

Role, confirmed by the user on 2026-12-22: senior developer and team lead, who also makes their own products.

Technologies: rebuilt from the user's own commits of the last year, on their request. Work: React, TypeScript, MUI, Vite, GraphQL with Apollo, REST API, Playwright, Vitest, Docker, Kubernetes, Bitbucket Pipelines, Claude Code. Own products: Tailwind CSS, Effect, Cloudflare Workers, Astro. Next.js is out: the user said they practically do not use it.

Do not name employers, clients, projects, years of experience, or numbers; none were approved for the card.

## Product Principles
1. Taking the contact away beats reading about Michal.
2. One object, one glance: if something does not fit on the card, it does not belong.
3. Every claim is one Michal has confirmed.
4. Phone first in the hand, still a pleasure under a cursor.

## Accessibility & Inclusion
Both sides reachable by keyboard and screen reader; motion has a reduced alternative.
