# FOLDER STRUCTURE

```
kashied-frontend/
  src/
    components/
      layout/      Navbar, Footer, PageWrapper, ScrollToTop
      ui/          Button, Card, SectionHeading, Tag, Input, Select
      home/        Hero, WhatWeDo, CtaStrip
      students/    CurriculumPicker, CurriculumCourses, SkillCourseGrid, WaitlistForm
      schools/     WorkshopGrid, OnboardPicker, InquiryForm
      contact/     ContactForm, FaqList
    pages/         Home, Students, Schools, Contact
    data/          curricula.js, courses.js, workshops.js, faq.js
    styles/        index.css (theme tokens + fonts)
    App.jsx
    main.jsx
```

Reusable components: `CourseCard`, `CurriculumPicker`, `LeadForm`, `SectionHeading`, `SelectableCard`.
