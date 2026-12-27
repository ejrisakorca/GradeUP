# GradeUP — Design Guide

All values live in [`css/variables.css`](../css/variables.css). **Never hard-code a color**: write `var(--navy)`, not `#15333c`.

## Colors

| Token | Hex | Used for |
|---|---|---|
| `--navy` | `#15333c` | Sidebar, Login/primary buttons, headings |
| `--green` | `#2e6b52` | Accent word "Academic", links |
| `--green-active` | `#2f7d5b` | Active sidebar item, progress bars, "today" |
| `--bg-page` | `#f8f5ef` | Page background (warm off-white) |
| `--bg-card` | `#fffdf9` | Cards |
| `--blob-beige` | `#efdfbf` | Decorative shapes |
| `--blob-lavender` | `#d9d4ec` | Decorative shapes |
| `--blob-sage` | `#9fb5ab` | Decorative shapes |
| `--icon-calendar` | `#2c4a6b` | Calendar icon |
| `--icon-assignments` | `#3f8a5a` | Assignments icon |
| `--icon-grades` | `#e2a63b` | Grades icon (gold) |
| `--icon-attendance` | `#7a6cb3` | Attendance icon (purple) |
| `--status-success` | `#3f9a63` | Completed / Active / Present |
| `--status-warning` | `#e8913a` | Pending / Late |
| `--status-danger` | `#e0524a` | Absent |

## Typography
- Font: **Inter** (Google Fonts), weights 400–800.
- Headings bold (700), body text regular (400).

## Shapes
- Cards: `border-radius: 16px`, thin border, soft shadow, lift on hover.
- Buttons and badges: pill-shaped (`999px`).
- Icons: [Bootstrap Icons](https://icons.getbootstrap.com/) (`<i class="bi bi-calendar3"></i>`).

## Ready-made classes (in `base.css`)
`.container` · `.btn .btn-primary` · `.btn .btn-outline` · `.card` · `.badge .badge-success / -warning / -danger` · `.text-accent` · `.text-muted` · `.icon-calendar / -assignments / -grades / -attendance`

## Pages
**Public:** Landing (Home, About, Features, Contact) · Login (choose role, then email + password)
**Student:** Dashboard · Calendar · Assignments · Grades · Attendance · Profile
**Teacher:** Dashboard · Calendar · Assignments (create) · Profile

## Images needed (`assets/img/`)
- `Fakulteti_Teknik_-_Prishtine.jpg`: hero
- `student-studying.svg`: About section
- `library.jpg`: Login page
- `avatar-student.svg`, `avatar-teacher.svg`: dashboards

See [assets/CREDITS.md](../assets/CREDITS.md) for sources, licenses and which photos are still missing.
