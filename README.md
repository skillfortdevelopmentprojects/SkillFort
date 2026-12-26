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
