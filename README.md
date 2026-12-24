# FOLIS-website

Website for Flower of Love International School, La, Accra, Ghana.

## Run locally

Requires Node.js.

1. `npm install`
2. `npm run dev`, then open http://localhost:3000

`npm run build` writes the finished site to `dist/`.

## Where things are

| To change | Edit |
| --- | --- |
| School details, school news, map location | `src/data/schoolContent.ts` |
| Term dates, holidays, BECE | `src/data/school-calendar.json` |
| Topics in each class and term | `scripts/curriculum-plan.mjs`, then run `npm run curriculum` |

Don't edit `src/data/curriculum.json` or `src/data/official-notices.json`: they are generated.

## What updates by itself

- **Current term, next events, past events, academic year and BECE date** follow today's date and `school-calendar.json`.
- **GES and NaCCA headlines** are checked daily by `.github/workflows/update-ges-data.yml` and published on the News page. Both sites sometimes refuse automated readers; the last good headlines then stay up.
- **Curriculum changes** are checked daily but not published unseen. New topics wait on the `curriculum-update` branch and an issue is opened.
- **Reminders** are opened as issues when a headline mentions the curriculum or calendar, and two months before the calendar on the site runs out.

GES and NaCCA publish no data feed for the curriculum or the school calendar, so those two need a person to confirm them. On public repositories GitHub pauses scheduled workflows after 60 days without activity; re-enable it from the Actions tab.

## Curriculum sources

- KG and Basic 1–6: NaCCA curricula (2019) and the sample yearly schemes in the NaCCA Teacher Resource Pack.
- JHS 1–3: the Common Core Programme, with terms from the 2026/2027 annual schemes published for teachers at mingycomputersgh.wordpress.com.
- Learning points: NaCCA content standards, from the [ghana-basic-curriculum](https://github.com/josephstanley7/ghana-basic-curriculum) dataset (curriculum content © NaCCA, Ministry of Education).
