# Biyuni Tharuka Portfolio

A React and TypeScript portfolio for web, Android, and academic projects. The homepage uses locally defined content, so case studies and project filters work independently of the GitHub API.

## Run locally

Use Node.js 20.19 or newer within Node 20, or Node.js 22.12 or newer. Node.js 22 is a suitable choice for local development and Vercel.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To inspect the production bundle, run the build and preview commands.

```sh
npm run build
npm run preview
```

## Check the application

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The browser suite starts a production preview and a development server. It uses API fixtures for GitHub and a simulated contact endpoint to cover success, empty, rate-limit, network, and validation states. Set `PLAYWRIGHT_CHANNEL=msedge` to use an existing Microsoft Edge installation. Set `PORTFOLIO_LIVE_GITHUB=1` to run the optional live GitHub check. Set `PORTFOLIO_CAPTURE=1` to save desktop and mobile hero captures in the ignored test output folder. Browser tests run against the latest local build, so rebuild first after changing the source.

## Customize your content

| What to update | Location and fields |
| --- | --- |
| Name, introduction, rotating titles, biography, career direction, and philosophy | [src/data/profile.ts](src/data/profile.ts) |
| Education and optional academic research | `education`, `esoftEducation`, and `research` in [src/data/profile.ts](src/data/profile.ts) |
| Diploma certificate photos | Put flattened, redacted copies in `public/images/education/` and update each diploma’s `certificate` URL and dimensions |
| Hero portrait | Put portrait images in `public/images/` and update the URLs, alt text, and dimensions in `profile.portrait` |
| Social profiles and professional email | Set `facebook`, `linkedin`, and `email` in [src/data/profile.ts](src/data/profile.ts) |
| CV | Put a PDF in `public/documents/` and set `profile.cv` to its root-relative URL, such as `/documents/biyuni-tharuka-cv.pdf`. This enables the Download CV button. |
| Project copy, category, stack, features, architecture, and case-study narrative | [src/data/projects.ts](src/data/projects.ts) |
| Skills and technology evidence | [src/data/skills.ts](src/data/skills.ts) |
| Experience | [src/data/experience.ts](src/data/experience.ts) |
| Certifications and achievements | [src/data/certifications.ts](src/data/certifications.ts) |
| Homepage metadata and favicon | [src/utils/siteMetadata.ts](src/utils/siteMetadata.ts) and [public/favicon.svg](public/favicon.svg) |

Add only information you want visible on a public site. Use the `contribution` field for your own role in a project and the `team` field to identify group work. Empty experience, certification, and research collections automatically hide their sections. Missing case-study notes remain visibly pending until you supply them.

### Project screenshots and demos

1. Put real, shareable screenshots under `public/projects/<slug>/`. Prefer WebP or AVIF. Export a smaller version when the original is large.
2. In the matching project’s `images` array, provide `src`, a descriptive `alt`, a `caption`, and the original `width` and `height`. An optional `srcSet` can list multiple widths.
3. Put the preferred cover first. The same entries populate the keyboard-accessible screenshot gallery.
4. Set the `demo` field only after verifying that its public HTTPS URL opens the correct application. Project illustrations appear when no cover is configured.
5. ZeroWaste has a local draft page because the public GitHub profile describes the design but a project source link remains unverified. Set `repository` for a verified GitHub URL or `designUrl` for a verified design URL, then set `draft: false` to publish the case study.

Example image entry

```ts
{
  src: '/projects/habitmind-wellness-app/dashboard-800.webp',
  srcSet: '/projects/habitmind-wellness-app/dashboard-480.webp 480w, /projects/habitmind-wellness-app/dashboard-800.webp 800w',
  alt: 'HabitMind dashboard showing the habits and hydration panels',
  caption: 'HabitMind dashboard',
  width: 800,
  height: 1400,
}
```

### Contact

Without configuration, the form is visibly disabled and offers the GitHub profile as a contact option. To enable it, set `VITE_CONTACT_ENDPOINT` in `.env.local` or Vercel. Supply a public HTTPS URL or a same-origin endpoint path. The endpoint must accept a JSON POST with `name`, `email`, `subject`, and `message`, allow cross-origin requests from your portfolio when needed, and validate those fields server-side. Return a successful HTTP status with the JSON body `{"success": true}` only when the message has been accepted for delivery. Store any delivery credentials on the server.

## Deploy to Vercel

1. Create or import a repository containing this project in an account you control, then import that repository into Vercel.
2. Select the Vite framework preset and Node.js 22. The included Vercel config builds with `npm run build`, serves `dist`, and routes direct project URLs through React Router.
3. Set `VITE_SITE_URL` to your final HTTPS site origin for canonical URLs. Set `VITE_CONTACT_ENDPOINT` if a contact backend is ready. All `VITE_` variables are public client configuration.
4. Deploy. Verify the homepage, refresh a case-study URL, and check the contact state on the deployed origin. [Vercel’s Vite guide](https://vercel.com/docs/frameworks/frontend/vite)

The homepage has static Open Graph metadata. The case studies update their metadata when React runs, so link previews from crawlers that skip JavaScript use the homepage tags.

## Project structure

```text
public/
  documents/         Downloadable CV
  images/            Profile portrait and general portfolio images
  projects/          Project screenshots
  favicon.svg
src/
  components/
    common/          Links, section headers, and tags
    layout/          Navigation, logo, and footer
    ui/              Hero portrait, project cards, visuals, and gallery
  contexts/          Persistent theme
  data/              Profile, projects, skills, experience, and certificates
  hooks/             GitHub state, metadata, and route focus
  pages/             Home, case studies, and 404
  sections/          Individual homepage sections
  services/          GitHub and contact HTTP requests
  types/             TypeScript content models
  utils/             Shared navigation
  App.tsx
  main.tsx
  index.css
tests/               Playwright browser coverage
index.html
vite.config.ts
vercel.json
```

## Project sources

- The public profile supplies the display name, current focus, education context, and ZeroWaste description. [Biyuni’s GitHub profile](https://github.com/Tharuka742)
- The four public case studies draw from their READMEs, repository descriptions, and source trees. [Cinna Ceylon](https://github.com/Tharuka742/cinna-ceylon-management-system), [HabitMind](https://github.com/Tharuka742/HabitMind_Wellness_App), [SmartStock](https://github.com/Tharuka742/SmartStock-), [Task Manager Agent](https://github.com/Tharuka742/Task_Manager_Agent)
- The Smart Campus README lists Biyuni among the contributors to the academic group project. [Smart Campus Operations Hub](https://github.com/Tharuka742/PAF_Project_SmartCampus)

