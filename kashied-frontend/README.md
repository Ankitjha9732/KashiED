# KashiED — Frontend

Frontend for **KashiED**, an educational platform for international curriculum prep (IGCSE / IB), student upskilling, and school curriculum associations.

> Frontend only. All data is mock data in `src/data/`, forms log their payload with `console.log`, and there are no API calls or auth yet.

## Stack

- Vite + React + TypeScript (`@/` alias → `src/`)
- React Router
- Tailwind CSS v4 (theme tokens in `src/styles/index.css`)
- Framer Motion (subtle, respects `prefers-reduced-motion`)
- React Hook Form
- lucide-react icons, clsx + tailwind-merge (`cn` helper)

## Fonts

- **General Sans** — headings
- **Satoshi** — body and UI

Loaded via Fontshare with system fallbacks.

## Routes

| Route | Page | Highlights |
|---|---|---|
| `/` | Home | Floating pill navbar, headline hero with CTAs, pastel direction-card carousel, closing CTA strip |
| `/students` | For Students | Small hub with two pastel cards linking to curriculum and upskill |
| `/curriculum` | Curriculum chooser | IGCSE / IB option cards (radio-group, facts, chips, illustrations), "Enter" button |
| `/curriculum/:id` | Curriculum dashboard | App-shell layout: sidebar, mesh banner, search / group / level filters, course cards, waitlist dialog. Unknown ids redirect to `/curriculum` |
| `/upskill` | Upskill dashboard | Same dashboard shell and cards for upskilling courses (no curriculum chip) |
| `/schools` | For Schools | IB / IGCSE association picker (`?assoc=ib` or `?assoc=igcse` preselects), continue button, school inquiry form |
| `/contact` | Contact | School / student form toggle, contact details, FAQ |

`/curriculum/:id` and `/upskill` render without the marketing navbar or footer.

## Getting started

```bash
cd kashied-frontend
npm install
npm run dev
```

Other scripts:

```bash
npm run build      # typecheck + production build
npm run typecheck  # tsc --noEmit
npm run preview    # preview production build
npm run lint       # oxlint
```

## Folder structure

```
src/
  components/
    layout/         Navbar, Footer, ScrollToTop
    ui/             Button, SectionHeading, Tag, Input, Select, Textarea,
                    CutCornerFrame, Reveal, dropdown-navigation,
                    notched-project-card
    home/           Hero, DirectionCard, DirectionCarousel, CtaStrip
    illustrations/  Subject SVG illustrations + CourseIllustration map
    curriculum/     OptionCard (radio option card)
    dashboard/      DashboardLayout, DashboardSidebar, DashboardBanner,
                    CoursesExplorer, CourseCard, WaitlistDialog,
                    InitialsAvatar, StarRating
    schools/        InquiryForm
    contact/        ContactForm, FaqList
  pages/            Home, Students, CurriculumSelect, CurriculumDashboard,
                    UpskillDashboard, Schools, Contact
  data/             courses, curricula, skills, dashboard, students, schools,
                    home, directions, navItems, navigation, contact, faq, options
  lib/              utils.ts (cn helper), useFavorite.ts (localStorage favourites)
  styles/           index.css (theme tokens + utilities)
  App.tsx           BrowserRouter, ScrollToTop, site layout + dashboard routes
  main.tsx
```

## Forms (frontend-only)

| Form | Payload logged |
|---|---|
| Waitlist dialog | `{ name, email, grade, courseId, courseTitle, curriculum }` |
| School inquiry | `{ schoolName, contactPerson, email, phone, city, message, association }` |
| Contact | `{ type: "school" \| "student", name, email, phone, message, ...extra }` |

Each form validates inline, shows errors with `aria-invalid` / `aria-describedby`, and swaps to a success state with a reset option.

## Theme tokens

Defined in `src/styles/index.css` via Tailwind v4 `@theme`:

`navy #12244D`, `azure #3E7BFA`, `cyan #22B8CF`, `bg #F4F7FB`, `card #FFFFFF`, `line #DDE4EF`, `ink #101A2E`, `slate #5A6B85`, `tint-blue #E6EEFF`, `tint-purple #EEE8FF`, `tint-cyan #E0F7FA`, `tint-azure #EEF3FF`, `track #EEF2F8`, `azure-deep #2A5FD6`, `purple #6D4FD8`, `teal #0D7480`, `green #1FA971`, `amber #F59E0B`.

Component styles follow the theme: white rounded cards with 1px `line` borders, azure primary buttons, cyan selected states, navy dark panels. `green` and `amber` are used only for course status (Live / Coming soon).

## Notes

- Contact details in `src/data/contact.ts` are placeholders — replace with real details.
- Course `waitlistCount` values are mock data and are labelled as such on the cards.
- Course favourites are stored in `localStorage` under `kashied:favorites`.
- Swap any future backend for the `console.log` handlers in `WaitlistDialog`, `InquiryForm`, and `ContactForm`.
- Animations and transitions are disabled/shortened automatically under `prefers-reduced-motion`.
