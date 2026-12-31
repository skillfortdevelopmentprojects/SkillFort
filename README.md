# SkillFort website

React, TypeScript and Vite.

```
npm install
npm run dev        # local development
npm run build      # type-check and build into dist/
npm run preview    # serve the build
npm run assets     # regenerate web images from /external
```

## Where things live

| Path | Contents |
| --- | --- |
| `src/data` | All site content: navigation, courses, career paths, stories, campuses, FAQs, blogs, quizzes |
| `src/components/navbar` | Navbar, dropdown and mega menu (`NavMenu`), mobile drawer, theme toggle |
| `src/components/home` | Home page sections |
| `src/components/SiteLayout.tsx` | What every page shares: navbar, branch map, footer and contact button |
| `src/components/branches` | The branch map shown above the footer on every page |
| `src/components/home/Hero.tsx` | The first screen. `PlacementBoard.tsx` is its floating dashboard |
| `src/components/home/Journey.tsx` | The scroll-driven walk below it. `drawJourney.ts` holds the timing and where people stand, `src/data/journeyProfiles.ts` the five profiles |
| `src/pages` | One file per route. Paths are defined in `src/lib/routes.ts` |
| `src/styles/tokens.css` | Colours for both themes, fonts and spacing |
| `external` | Original brand assets. The site uses optimised copies in `src/assets` |

To add a navigation item, edit `src/data/navigation.ts`. The desktop menus, mobile drawer and footer all read from it.

## Settings

Copy `.env.example` to `.env`.

- `VITE_ENQUIRY_ENDPOINT`: receives every enquiry form as a JSON POST. When empty, forms open the visitor's email app instead.
- `VITE_PORTAL_URL`: learner portal address. When empty, the Sign In page explains that online sign-in is not available yet.

## Hosting

The site is a single-page app, so the server must return `index.html` for unknown paths. `public/_redirects` (Netlify, Cloudflare Pages) and `public/.htaccess` (Apache) already do this.

## Photo credits

The people and buildings in the walk to SkillFort are real photographs from Unsplash, used under the [Unsplash License](https://unsplash.com/license). The people are models, not SkillFort learners. The people are photographed by [Fotos (@fotospk)](https://unsplash.com/@fotospk), with the background removed.

| File in `external/hero` | Unsplash image |
| --- | --- |
| `fresher-before`, `fresher-after` | photo-1659355893735-ab18e2e73ba8, photo-1659355894276-0df36279b215 |
| `career-gap-before`, `career-gap-after` | photo-1659356576731-70aedbe6b4be, photo-1659356576046-843970eec9d7 |
| `non-it-before`, `non-it-after` | photo-1659356576803-5ab91b17a9db, photo-1659356575995-a389266507b5 |
| `better-package-before`, `better-package-after` | photo-1659353222076-cac9040681fd, photo-1659353219150-377222056797 |
| `domain-change-before`, `domain-change-after` | photo-1659355889803-24ed3339fbbe, photo-1659355894218-47ead670f7f5 |
| `../mentor/mentor.jpg` | photo-1758876203026-99a024dc43b9 by [@silverkblack](https://unsplash.com/@silverkblack), cropped |
| `../mentor/step-resume.jpg` | photo-1698047681432-006d2449c631 by [@resumegenius](https://unsplash.com/@resumegenius), cropped |
| `../mentor/step-call.jpg` | photo-1758873268550-48f1506510fc by [@silverkblack](https://unsplash.com/@silverkblack), cropped |
| `../mentor/step-calendar.jpg` | photo-1654154196885-3810c262e626 by [@covene](https://unsplash.com/@covene), cropped |
| `../mentor/step-rounds.jpg` | photo-1573497620053-ea5300f94f21 by [@wocintechchat](https://unsplash.com/@wocintechchat), cropped |
| `../mentor/step-offer.jpg` | photo-1698047682091-782b1e5c6536 by [@resumegenius](https://unsplash.com/@resumegenius), cropped |
| `../campus/campus.jpg` | photo-1758270705172-07b53627dfcb by [@silverkblack](https://unsplash.com/@silverkblack), cropped. A stock lecture hall, not a SkillFort campus |
| `../campus/home.jpg` | photo-1758612214848-04e700d192ce by [@silverkblack](https://unsplash.com/@silverkblack), cropped |
| `facade-day` | photo-1656213348062-497af8b8e685 by [@panos_kats](https://unsplash.com/@panos_kats), straightened and cropped |
| `facade-night`, `lobby` | photo-1576242112365-49e5d83e1b31, cropped |

The build supports browsers from 2021 on (`build.target` in `vite.config.ts`). Raising it makes older iPhones ignore the phone layouts, so check there first.

To replace a person, put a transparent WebP with the same name in `external/hero` and run `npm run assets`. If the new person is much wider or narrower, update `WIDTHS` in `src/components/home/drawJourney.ts`, which keeps people from overlapping.
