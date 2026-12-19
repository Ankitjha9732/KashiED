# THEME: Sky-blue

## Colors
| Token | Hex | Use |
|---|---|---|
| `navy` | `#12244D` | Footer, dark sections/cards, sidebar-style panels (white text on top) |
| `azure` | `#3E7BFA` | Primary buttons, main progress bars |
| `cyan` | `#22B8CF` | Selected state, highlights, goal ring |
| `bg` | `#F4F7FB` | Dashboard background |
| `card` | `#FFFFFF` | Content cards |
| `border` | `#DDE4EF` | Card borders (1px) |
| `ink` | `#101A2E` | Headings |
| `slate` | `#5A6B85` | Secondary text |
| `tint-blue` | `#E6EEFF` | Course thumbnails / pastel cards |
| `tint-purple` | `#EEE8FF` | Course thumbnails / pastel cards |
| `tint-cyan` | `#E0F7FA` | Course thumbnails / pastel cards |

Pastel tints are paired with a darker matching label color of the same hue.

## Tailwind (v4) tokens example
```css
@import "tailwindcss";

@theme {
  --color-navy: #12244D;
  --color-azure: #3E7BFA;
  --color-cyan: #22B8CF;
  --color-bg: #F4F7FB;
  --color-card: #FFFFFF;
  --color-line: #DDE4EF;
  --color-ink: #101A2E;
  --color-slate: #5A6B85;
  --color-tint-blue: #E6EEFF;
  --color-tint-purple: #EEE8FF;
  --color-tint-cyan: #E0F7FA;
  --font-display: "Clash Display", system-ui, sans-serif;
  --font-body: "Satoshi", system-ui, sans-serif;
}
```

## Typography
Pick from the Awwwards free fonts collection: https://www.awwwards.com/awwwards/collections/free-fonts/
Suggested: **Clash Display** or **Cabinet Grotesk** (headings) + **Satoshi** or **General Sans** (body). Always include a fallback stack.

## Components
- **Cards**: white, 1px `border`, `rounded-2xl`, soft shadow, generous padding.
- **Primary button**: `azure` bg, white text, rounded-xl, hover slightly darker, focus-visible ring.
- **Selected card**: `cyan` border/ring + subtle tint.
- **Dark card**: `navy` bg, white text.
- **Section spacing**: large vertical padding (py-16 to py-24), max-width container.
- **Motion**: subtle (fade/slide up on scroll, 200 to 400 ms). No flashy effects.
