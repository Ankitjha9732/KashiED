# DATA: mock data shapes (`src/data/`)

## curricula.js
```js
export const curricula = [
  {
    id: "igcse",
    name: "IGCSE",
    fullName: "International General Certificate of Secondary Education",
    description: "...",
    levels: ["Grade 9", "Grade 10"],
    courses: [
      { id: "igcse-math", title: "Mathematics", tint: "blue", status: "Early access" },
    ],
  },
  {
    id: "ib",
    name: "IB",
    fullName: "International Baccalaureate",
    description: "...",
    levels: ["Grade 11 (DP1)", "Grade 12 (DP2)"],
    courses: [
      { id: "ib-math-aa", title: "Math AA", tint: "purple", status: "Early access" },
    ],
  },
];
```

## courses.js (upskill)
```js
export const skillCourses = [
  { id: "ai-ml", title: "AI & ML", blurb: "...", tint: "blue", level: "Beginner" },
  // financial skills, entrepreneurship, public speaking, leadership, communication
];
```

## workshops.js (schools)
```js
export const workshops = [
  { id: "ai", title: "AI", outcomes: ["..."], tint: "cyan" },
  // finance, public speaking, managerial skills
];
export const onboardingSteps = ["Audit", "Teacher training", "Curriculum setup", "Ongoing support"];
```

## Form payloads (console.log for now)
- Waitlist: `{ name, email, grade, interest }`
- School inquiry: `{ schoolName, contactPerson, email, phone, city, interest, message }`
- Contact: `{ type: "school" | "student", name, email, phone, message, ...extra }`
