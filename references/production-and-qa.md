# Production and quality assurance

Use this reference when creating distributable HTML, PDF, or EPUB files.

## Canonical source and folder structure

Keep `manuscript.md` as the canonical editorial source unless the user supplies a different source of truth. A typical project is:

```text
ebook-project/
|-- project-brief.md
|-- design-spec.md
|-- outline.md
|-- source-ledger.md
|-- manuscript.md
|-- qa-report.md
|-- assets/
|   |-- images/
|   `-- fonts/
|-- web/
|   |-- index.html
|   `-- ebook.css
`-- dist/
    |-- ebook.pdf
    `-- ebook.epub
```

Do not duplicate content manually across formats when a reproducible conversion is available.

## HTML

- Use semantic elements and a logical heading order.
- Keep CSS variables for theme tokens.
- Make the reading layout responsive and printable.
- Avoid runtime dependencies unless the brief truly needs them.
- Include alt text for meaningful images and empty alt text for purely decorative images.
- Ensure keyboard-visible links and adequate contrast.
- Test narrow and wide viewports.

The bundled HTML/CSS is a starting system, not a finished brand.

## PDF

- Define page size, margins, bleed, and safe zones for the intended channel.
- Embed or reliably substitute fonts.
- Keep images at sufficient effective resolution.
- Generate a navigable table of contents and bookmarks when supported.
- Check headers, footers, page numbers, links, widows/orphans, blank pages, and chapter starts.
- Render pages to images and inspect them. Source-level validity is insufficient.

## EPUB

- Use semantic XHTML, a valid navigation document, metadata, language, title, author, and cover declaration.
- Prefer reflowable layout unless the content genuinely requires fixed layout.
- Avoid fragile positioning, viewport assumptions, and unsupported web effects.
- Provide fallbacks for fonts and complex visuals.
- Validate with an EPUB validator when available and test in at least one actual reader.

## Visual inspection set

At minimum inspect:

- cover at full size and thumbnail size;
- title/copyright pages;
- table of contents and links;
- first chapter opener;
- one typical reading spread/page;
- densest page;
- every unique component type;
- pages with tables, images, diagrams, notes, or citations;
- final chapter and back matter.

## QA report

Record:

- requested and produced formats;
- tools and conversion path used;
- structural validation results;
- pages/screens inspected;
- accessibility checks;
- citation and link status;
- known limitations or untested readers/platforms;
- final filenames and sizes.

Never describe a check as passed if it was not run.

