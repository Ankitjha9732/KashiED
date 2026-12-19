# PAGES

## Routes
`/` Home, `/students`, `/schools`, `/contact`

## Layout (all pages)
- **Navbar**: logo "KashiED", links (Home, For Students, For Schools, Contact), "Get Started" button, mobile menu.
- **Footer**: navy background, links, short tagline.
- Scroll to top on route change.

## Home `/`
- **Hero**: KashiED name, clear intro, short description, two buttons: **For Schools** (to `/schools`), **For Students** (to `/students`). Subtle animated background / text effect (React Bits / 21st.dev).
- **What we do** (3 pastel cards): International Curriculum Prep, Skill Upskilling, School Workshops & Onboarding.
- **Closing CTA** strip.

## Students `/students`
**A. International curriculum**
- Heading: "Are you a student who wants to study an international curriculum?"
- Two large selectable cards: **IGCSE** (International General Certificate of Secondary Education) and **IB** (International Baccalaureate).
- On selection, animate in the classes/levels + course cards for that curriculum (pastel thumbnail, label, "Early access" tag). Selected card gets the cyan accent. No page reload.

**B. Upskill**
- Heading: "Are you a student who wants to upskill yourself?"
- Course cards: AI & ML, Financial Skills, Entrepreneurship, Public Speaking, Leadership, Communication.

**C. Early-access / waitlist form**
- Fields: name, email, grade, interest (IB / IGCSE / Skills). Validation + success state.

## Schools `/schools`
- **Intro**: hands-on workshops and short courses for Indian schools.
- **Workshops grid**: AI, Finance, Public Speaking, Managerial Skills.
- **Onboard a curriculum**: "Are you a school that wants to onboard an international curriculum?" Two selectable options (IB / IGCSE); each reveals how KashiED helps (audit, teacher training, curriculum setup, ongoing support).
- **Inquiry form**: school name, contact person, email, phone, city, interested in (workshops / IB / IGCSE), message.

## Contact `/contact`
- Toggle: **I'm a school** / **I'm a student**, which changes the fields shown.
- Common: name, email, phone, message. School: school name, role. Student: grade, curriculum interest.
- Contact details block + short FAQ.
