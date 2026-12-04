# Quick Update Guide

Almost everything is edited in **`src/data/portfolio.js`**. Save, check with `npm run dev`, then `git push`.

| I want to… | Where |
|---|---|
| Change email / phone | `personal.email`, `personal.phone` |
| Change GitHub / LinkedIn | `social` |
| Rewrite About text | `about.paragraphs` |
| Add a project | copy a block in `projects` |
| Add a skill | add a string to a `skills` category |
| Add a certificate | copy a block in `certifications` |
| Change accent colour | `--accent` in `src/styles/tokens.css` |

## Example: add a skill
```js
{ category: 'Tools', items: ['Git', 'GitHub', 'Visual Studio Code', 'Postman'] }
```

## Example: add a certification with a PDF
1. Copy `my-course.pdf` into `public/certificates/`.
2. Add:
```js
{
  title: 'Course Name',
  issuer: 'Provider',
  meta: ['Month Year', 'Any other honest detail'],
  link: { label: 'View Certificate', href: '/certificates/my-course.pdf' },
}
```

## Example: when a project gets a live demo
Add `live: 'https://your-demo-url'` to that project. The "Live website" button appears automatically.

## Honesty checklist
Describe skills at the level you really have, avoid invented numbers, and mark learning-stage skills as "(Basics)".
