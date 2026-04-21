# Design Brief

## Purpose & Context
Recovery/wellness app for tracking sobriety milestones across multiple addictions. Users track days sober and receive context-aware encouragement. Protective, non-judgmental, dignity-forward.

## Tone & Aesthetic
Warm, humane, hopeful. Hospital-meets-wellness-center. Minimal, focused, never patronizing. Dignified serif typography paired with modern sans-serif. Dark mode primary (protective, calming for late-night use).

## Color Palette

| Token           | Light Mode      | Dark Mode       | Purpose                      |
|-----------------|-----------------|-----------------|------------------------------|
| Primary         | `0.65 0.18 215` | `0.72 0.16 215` | Soft teal/cyan (growth)      |
| Accent          | `0.75 0.15 70`  | `0.78 0.16 70`  | Warm amber/gold (celebrate)  |
| Success         | `0.65 0.14 160` | `0.68 0.16 160` | Soft green (renewal)         |
| Destructive     | `0.58 0.14 30`  | `0.62 0.15 30`  | Soft coral (compassion)      |
| Background      | `0.97 0.01 70`  | `0.13 0.02 260` | Warm cream / deep navy       |
| Card            | `0.99 0.01 70`  | `0.16 0.02 260` | Elevated surfaces            |
| Foreground      | `0.15 0.01 250` | `0.92 0.02 70`  | Text & icons                 |
| Muted           | `0.9 0.02 70`   | `0.22 0.02 260` | Secondary text, borders      |

## Typography
- **Display**: Lora (serif, warm, dignified) — large day counts, headings
- **Body**: DM Sans (modern, clean) — UI text, descriptions
- **Mono**: Geist Mono (data) — timestamps, streaks, metrics

Type scale: `text-xs` (11px) → `text-lg` (18px); `font-semibold` for emphasis.

## Shape Language
- **Border radius**: `12px` (warm, welcoming, not clinical)
- **Spacing**: `8px` base grid; breathing space in card layouts
- **Elevation**: Soft shadows (`elevation-soft`, `elevation-card`) — never harsh

## Structural Zones

| Zone           | Background    | Border        | Elevation          | Purpose                |
|----------------|---------------|---------------|--------------------|------------------------|
| Header         | `bg-card`     | `border-b`    | `shadow-soft`      | Title & navigation     |
| Content        | `bg-background` | none        | none               | Main dashboard area    |
| Milestone card | `bg-card`     | `border`      | `shadow-card`      | Featured day counter   |
| Streaks list   | `bg-background` | `border-b`  | none               | Stacked addiction rows |
| CTA button     | `bg-primary`  | none          | `shadow-soft`      | Action (restart, log)  |

## Component Patterns
- **Day counter**: Large serif heading (e.g., `text-5xl`) with muted label below
- **Milestone badge**: Rounded pill, `bg-accent`, `text-accent-foreground`, `milestone-glow` shadow on unlock
- **Encouragement zone**: Italic serif quote, centered, soft card background
- **Relapse compassion**: Soft coral border, empathetic tone, reset button below

## Motion & Animation
- **Fade-in**: Cards enter on load (`animate-fade-in`)
- **Scale-in**: Milestones unlock with scale + glow (`animate-scale-in` + `milestone-glow`)
- **Milestone pulse**: Gentle rhythm on achieved badges (`animate-milestone-pulse`)
- **Interaction**: Buttons/links use `transition-smooth` on hover

## Constraints
- No gradients (solid colors only)
- No neon or glow effects (use sparingly via accent token)
- No playful iconography (use icons from Lucide, monochrome only)
- Animations max 0.6s duration
- Card stack max 3 addiction cards per viewport

## Differentiation
Sobriety apps often feel clinical or overly cheerful. This design balances warmth (serif, teal, soft curves) with dignity (minimal ornament, focus on data, no infantilizing language). Milestones celebrate without noise.

## Signature Detail
Milestone unlock animation: Card scales gently, shadow glows with accent color for ~0.6s, then settles. No sound, no confetti — just calm affirmation.
