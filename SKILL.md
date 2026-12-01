---
name: ebook-studio
description: Create and revise complete ebooks from idea through research, writing, editorial review, and modern theme-responsive visual production. Use when Claude is asked to plan, write, design, format, or finish an ebook; not for merely summarizing or analyzing an existing book.
---

# Ebook Studio

Create a coherent, useful, visually distinctive ebook whose content and design both respond to the user's brief. Preserve the user's language, audience, claims, constraints, brand, and intended publishing channel.

## Route the work

- For a complete ebook, follow [references/workflow.md](references/workflow.md) stage by stage.
- For covers, page design, visual systems, illustrations, or theme interpretation, read [references/visual-direction.md](references/visual-direction.md).
- For factual research, citations, drafting, or editing, read [references/research-and-editorial.md](references/research-and-editorial.md).
- For HTML, PDF, EPUB, accessibility, packaging, or rendered-file QA, read [references/production-and-qa.md](references/production-and-qa.md).

Load each reference when its phase begins; do not front-load every reference for a narrow request.

## Operating rules

1. Extract the brief from the prompt before asking questions. Ask only for a missing choice that would materially change the result. Otherwise make a reasonable assumption, record it in the project brief, and continue.
2. Treat visual direction as part of the product concept, not decoration added at the end. Translate the subject, audience, emotional tone, and promised transformation into design tokens and recurring visual motifs.
3. Keep content and design synchronized. Chapter rhythm, diagrams, callouts, examples, typography, color, and imagery must reinforce the same reader journey.
4. Do not invent facts, sources, quotes, testimonials, statistics, or citations. Mark unresolved claims and research debt explicitly.
5. Prefer decisive progress over repeated approval gates. Pause only when a choice is high-impact, irreversible, legally sensitive, or impossible to infer safely.
6. Never claim a PDF, EPUB, link, image, or font was produced or verified unless the file exists and the relevant checks were actually run.

## Start every project

Create a project folder and copy these working templates when useful:

- [assets/templates/project-brief.md](assets/templates/project-brief.md)
- [assets/templates/design-spec.md](assets/templates/design-spec.md)
- [assets/templates/source-ledger.md](assets/templates/source-ledger.md)

For a rendered ebook, copy [assets/web/ebook.html](assets/web/ebook.html) and [assets/web/ebook.css](assets/web/ebook.css) as a starting point. Adapt their tokens and components; do not preserve the default palette when it conflicts with the brief.

## Completion standard

A full project should normally contain:

- `project-brief.md`: audience, transformation, scope, voice, format, assumptions, and success criteria;
- `design-spec.md`: theme interpretation, cover concept, typography, color, components, imagery, and accessibility decisions;
- `outline.md`: reader journey, chapter jobs, word budgets, visual opportunities, and research needs;
- `source-ledger.md`: source details, claim mapping, status, and citation notes;
- `manuscript.md`: edited source manuscript with clear structural markup;
- `web/`: self-contained HTML/CSS version when layout production is requested;
- final PDF and/or EPUB when requested and supported by available tools;
- `qa-report.md`: checks performed, remaining limitations, and exact deliverables.

Run `node scripts/validate-ebook.mjs <project-folder>` before declaring a project complete. Treat its result as a baseline structural check, not a substitute for editorial and visual review.

