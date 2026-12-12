# Dynamic Carbons Platform

A clean, standalone blue-and-white website and AI-powered B2B sales/marketing platform prototype for Dynamic Carbons.

## Run

```bash
npm start
```

Open `http://localhost:4173`.

## Verify

```bash
npm run verify
```

## Architecture

- `index.html`: public site and dashboard shell.
- `src/styles.css`: responsive premium industrial design system.
- `src/app.js`: UI interactions, quote flow, product finder, dashboard rendering.
- `src/data/catalog.js`: editable mock catalogue, applications, resources, pipeline data.
- `src/services/leadScoring.js`: deterministic lead scoring with score reasons.
- `src/services/mockCrm.js`: local CRM store interface.
- `src/services/assistant.js`: approved-knowledge assistant behavior with guardrails.
- `src/integrations/adapters.js`: mock integration adapters for email, WhatsApp, voice, social, ads and RAG.
- `src/admin/cms.js`: admin-facing content model for products, resources, regions and testimonials.

External APIs are intentionally represented as mock adapters. They do not claim to send email, WhatsApp, calls, ads, or CRM events until real providers and credentials are added.
