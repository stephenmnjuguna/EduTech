# Architecture

## Public Discovery Lab

The App Router homepage in `src/app/(public)/page.tsx` renders navigation, learning objectives, caregiver guidance and off-screen extensions on the server. Its section order is: hero with the brand-line H1 (“Small discoveries. Extraordinary possibilities.”), `#pathways` (four readiness-based stages — Under 3 caregiver-led, Explorer 5–7, Builder 8–10, Creator 11–14 — each card linking to `#activities`, never to an age-matched course), `#domains` (mathematics, computational thinking, coding and AI literacy), `#how-learning-happens` (live Discovery Lab behaviour distinguished from roadmap items), `#lab-preview` (the “Discovery Lab” H2 with server-rendered preview cards linking to each station anchor, holding no lab state), `#guidance` (caregiver and educator guidance, including the single “Browse courses” link to `/courses`), then the existing `#activities` directory and the four interactive stations, and a closing `#invitation` section. Each pathway link targets a real section on the page. The header uses ordinary route and section links with prefetch disabled so opening a lab exercise does not request teacher or library data.

`src/features/discovery-lab/` contains the following parts.

| Module | Responsibility |
| --- | --- |
| `types.ts` | Discriminated activity definitions, operations and feedback |
| `content/activities.ts` | The four authored activities, materials, instructions and prompts |
| `lib/evaluate.ts` | Pure checks for a repeating pair, an arithmetic progression, ordered operations and example coverage |
| `components/ActivityExperiment.tsx` | The client boundary for one activity. Native form inputs, per-kind controls and a shared submit/reset and live-feedback area |
| `components/PatternBoard.tsx`, `lab.module.css` | Original decorative geometry and locally scoped responsive presentation |
| `src/components/public/DiscoveryLabPreview.tsx` | Server-rendered preview cards for the four stations; links only, holds no lab state |

For a new activity kind, add its definition and content, implement its deterministic evaluator and controls, and test a supported revision from incorrect to correct plus reset. Keep user-facing choices connected to what the evaluator actually computes. Test the named anchor and keyboard path. Independent form instances own their answers and feedback. Editing a choice invalidates the preceding result. A fresh page load starts fresh.

The sorter tests colour coverage of a fixed apple set. Its simple rule can also accept a non-apple of a seen colour. That limitation is part of the physical extension. The lab sends no submissions and writes no browser or server records.

## Platform boundary

The existing app uses Next.js 16.1.4, React 19.2.3, Tailwind 4, TypeScript 5.9.3, Prisma 7.3.0, PostgreSQL and Clerk. The root layout mounts Clerk when a publishable key is configured. Public lab components do not call the auth or database layers. The course library keeps its existing identifiers, fixtures and access policy.

Dashboard statistics still use the authenticated `/api/dashboard/stats` contract. The UI distinguishes an outstanding request, an unavailable response, genuine zero activity and observed completions. A resume percentage measures lesson playback. Competencies remain unassessed.

Personal portfolios and saved learner artifacts need an explicit identity, ownership, retention and authorization design before their UI can ship.
