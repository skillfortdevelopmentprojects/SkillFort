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

## Courses, cart and wishlist

Every course lives once, in `src/data/programs.ts`. A course's `badge` also puts it in the Trending or Hot & New row; "Recommended for you" is worked out in `src/lib/recommend.ts` from the visitor's starting point and saved courses.

Fees are in `src/data/fees.json`, in rupees. **They are stand-ins: every course is set to 2,999.** Replace them before going live, use `original` only for a price the course was really sold at, and then set `placeholder` to `false`, which also lets search engines read the fees. A course left out of the file cannot be bought and shows "Ask for fee".

Ratings, trainers and student reviews go in `src/data/courseFacts.ts`, which has an example at the top. It is empty because SkillFort has not supplied them. Whatever is entered appears on the cards, the course page and the cart, and in the data for search engines.

Each course has its own page at `/programs/<slug>` (`src/pages/CourseDetailPage.tsx`). The syllabus on it is in `src/data/syllabus.ts`, as published on skillfortinstitute.com.

For a course photo, put `<slug>.jpg` in `external/courses` and run `npm run assets courses`.

The cart and wishlist are kept in the visitor's browser (`src/lib/shop.ts`).

## Accounts and orders

`server/api.mjs` holds accounts, sessions and orders in a SQLite file (`.data/skillfort.db`). It needs Node 24 or later and starts together with `npm run dev` and `npm run preview`. The site only uses it when `VITE_ACCOUNTS_API=/api` is set. It reads the fees from `fees.json` and refuses an order whose total does not match.

Without that setting, Sign In and Sign Up are a frontend demo. The forms check what was typed and show a success message, but any valid email and password is accepted, nothing is sent, and passwords are never kept. Checkout sends the order as an enquiry. Set up the server before real learners create accounts.

The account pages are `/sign-in`, `/sign-up`, `/forgot-password` and `/reset-password`. "Remember me" keeps a learner signed in for 30 days. Without it, the session ends when the browser closes, or after a day.

There is no online payment. An order is saved as "payment due", and the team calls the learner to take the payment.

On a live site, run `npm run server` on a host with a permanent disk. Vercel's functions do not keep files, so the database cannot live there. Then forward `/api/` on the site's own domain to that server, so the sign-in cookie works, and build the site with `VITE_ACCOUNTS_API=/api`. Until that is set, the live site runs the demo described above.

Settings for the server. It reads them from `.env` too:

- `PORT` (8787), `DATABASE_FILE` (`.data/skillfort.db`) and `FEES_FILE` (`src/data/fees.json`).
- `SITE_ORIGIN`: the site's address, such as `https://example.com`. Google sign-in and reset emails need it on a live site. Separate several with commas.
- `TRUST_PROXY=1`: set it only when the server is reached through your own proxy. It marks the cookie as HTTPS-only and reads the visitor's address from the proxy.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: turn on "Continue with Google". Create an OAuth client of the type "Web application" in the Google Cloud console, and add `https://your-site/api/google/callback` as an authorized redirect URI. For your own computer, also add `http://localhost:5173/api/google/callback`. Without the keys, the button is hidden on the live site.
- `SMTP_URL` and `MAIL_FROM`: send the "Forgot password" emails, for example `smtps://user:password@smtp.example.com` and `SkillFort <no-reply@example.com>`. Without them, `npm run dev` prints the reset link in the terminal, and the live site asks learners to contact their campus. A link works once, for 30 minutes.
- `ORDER_WEBHOOK_URL`: receives each new order as a JSON POST. Without it, orders are only in the database.

## Settings

Copy `.env.example` to `.env`.

- `VITE_ENQUIRY_ENDPOINT`: receives every enquiry form as a JSON POST. When empty, forms open the visitor's email app instead.
- `VITE_PORTAL_URL`: learner portal address. When set, the Sign In page also links to it.
- `VITE_ACCOUNTS_API`: address of the accounts and orders server. See above.

## Hosting

The site is a single-page app, so the server must return `index.html` for unknown paths. `vercel.json` (Vercel), `public/_redirects` (Netlify, Cloudflare Pages) and `public/.htaccess` (Apache) already do this.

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
| `../courses/ai-java-full-stack.jpg` | photo-1621857768404-fc6a3babee48 by [@ofspace](https://unsplash.com/@ofspace), cropped |
| `../courses/ai-python-full-stack.jpg` | photo-1573495612937-f01934eeaaa7 by [@wocintechchat](https://unsplash.com/@wocintechchat), cropped |
| `../courses/mern-mean.jpg` | photo-1681164315014-06bf36b2597a by [@ofspace](https://unsplash.com/@ofspace), cropped |
| `../courses/dotnet-php.jpg` | photo-1583508915901-b5f84c1dcde1 by [@lukepeters](https://unsplash.com/@lukepeters), cropped |
| `../courses/data-engineering.jpg` | photo-1573164713988-8665fc963095 by [@wocintechchat](https://unsplash.com/@wocintechchat), cropped |
| `../courses/data-analyst.jpg` | photo-1758691736483-5f600b509962 by [@silverkblack](https://unsplash.com/@silverkblack), cropped |
| `../courses/data-science.jpg` | photo-1581091877018-dac6a371d50f by [@thisisengineering](https://unsplash.com/@thisisengineering), cropped |
| `../courses/oracle.jpg` | photo-1580894908361-967195033215 by [@thisisengineering](https://unsplash.com/@thisisengineering), cropped |
| `../courses/snowflake.jpg` | photo-1573166755916-ef92a6806ab3 by [@wocintechchat](https://unsplash.com/@wocintechchat), cropped |
| `../courses/ai-ml.jpg` | photo-1581091226825-a6a2a5aee158 by [@thisisengineering](https://unsplash.com/@thisisengineering), cropped |
| `../courses/gen-ai.jpg` | photo-1603969409447-ba86143a03f6 by [@firosnv](https://unsplash.com/@firosnv), cropped |
| `../courses/agentic-ai.jpg` | photo-1653564142033-ab3532091515 by [@writecodenow](https://unsplash.com/@writecodenow), cropped |
| `../courses/devops-aws.jpg` | photo-1674483699209-25fb6d962119 by [@irzvn_](https://unsplash.com/@irzvn_), cropped |
| `../courses/cyber-security.jpg` | photo-1719400471588-575b23e27bd7 by [@abusaeid01](https://unsplash.com/@abusaeid01), cropped |
| `../courses/playwright-genai.jpg` | photo-1654262609484-76d1a8f3b016 by [@kelumchathu](https://unsplash.com/@kelumchathu), cropped |
| `../courses/rpa.jpg` | photo-1581093804475-577d72e38aa0 by [@thisisengineering](https://unsplash.com/@thisisengineering), cropped |
| `../courses/sap.jpg` | photo-1758691737124-05c5bffe46f0 by [@silverkblack](https://unsplash.com/@silverkblack), cropped |
| `../courses/digital-marketing.jpg` | photo-1758873268695-1b55590e507a by [@silverkblack](https://unsplash.com/@silverkblack), cropped |

The build supports browsers from 2021 on (`build.target` in `vite.config.ts`). Raising it makes older iPhones ignore the phone layouts, so check there first.

To replace a person, put a transparent WebP with the same name in `external/hero` and run `npm run assets`. If the new person is much wider or narrower, update `WIDTHS` in `src/components/home/drawJourney.ts`, which keeps people from overlapping.
