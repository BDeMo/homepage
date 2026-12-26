# Homepage project guidance

## Purpose

This repository contains Mingjia (Samuel Jayden) Shi's academic homepage. Keep
the site concise, professional, current, and personable.

## Current research positioning

- The primary research focus is **Efficient AI**.
- Relevant background and collaboration themes include efficient training and
  inference, model and data efficiency, multimodal learning, AI-native
  efficiency, optimization, generalization, and systems-aware AI.
- Do not describe the author as "exploring research directions"; that was an
  earlier stage.
- Do not maintain a "Works in hands" list for the previously listed directions;
  those works have been published.
- Keep the invitation for research collaborations and joint proposals.

## Editorial conventions

- Use polished, natural American English rather than literal translations.
- Prefer direct academic language, while retaining a small amount of the
  author's informal personality.
- Avoid inflated claims, unnecessary jargon, and vague phrases such as
  "resource preserving and ...".
- Use **Efficient AI** consistently as the umbrella term.
- Use **multimodal** as one word and **AI-native** with a hyphen.
- In reviewer-service lists, prioritize conferences covered by CSRankings, then
  list other conferences and journals separately. Preserve ACL Rolling Review
  (ARR) service and mention ACL, EMNLP, and NAACL as representative ARR venues.

## Visual direction

- Use a premium, minimalist technology aesthetic: deep navy surfaces, restrained
  cyan accents, subtle gradients, fine borders, and generous spacing.
- Keep visual effects quiet and functional. Avoid loud neon colors, excessive
  animation, dense decoration, and anything that reduces academic readability.
- Preserve responsive behavior, accessible contrast, reduced-motion support,
  and the existing Jekyll content structure.
- Keep the layout fluid across phone, tablet, desktop, and ultrawide widths;
  avoid fixed content widths and mismatched sidebar/content breakpoints.
- Put site-specific visual overrides in `_sass/_custom.scss`; avoid editing the
  upstream theme structure unless necessary.

## News maintenance

- News from December 2024 or earlier should remain in `_pages/about.md` for
  provenance but must be hidden from the rendered page with HTML comments.
- New news should be placed above older entries in reverse chronological order.
- Keep News entries in regular weight; do not bold paper titles or venues there.
- Do not delete historical news unless explicitly requested.

## Blog

- Write personal essays in natural, first-person English. Keep the author's
  humor, concrete examples, and open questions. Make hypothetical research
  examples clearly distinguishable from reported experimental results.
- Each essay lives in `blog/<slug>/index.md` with its illustration next to
  it. Use relative image paths, a dated front matter entry, `essay: true`,
  a unique, permanent `essay_number`, and a short excerpt. Keep Blog in the
  top navigation. List essays on the Blog page only, with no essay previews
  on the homepage or theme sample posts in the list.
- Show each essay’s view count beside its date on the Blog page and the essay
  itself. The counter uses `essay_number` so renaming an essay preserves its
  count. Only opening the live essay increments it. Keep previews and the
  listing read-only.
- Publish a bilingual essay as one entry with English as the default and a
  中文 switch beside the title. Set `title_zh` and wrap each version in a
  `div.essay-text` with matching `lang` and `data-version` attributes, as in
  Essay 3. The `#zh` link opens Chinese directly. Both versions share a counter.

## Homepage utilities

- Keep the footer RSS/Feed link hidden unless explicitly requested again.
- Keep each major homepage section in an open-by-default, user-collapsible
  `<details class="homepage-section" open>` block.

## Verification

- After editing, inspect the rendered homepage or run the Jekyll build when the
  local toolchain is available.
- Check links, Markdown/HTML comment boundaries, headings, and the mobile-facing
  sidebar biography.
