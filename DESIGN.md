# DESIGN.md - PhysioTrack UI System

## UI Direction
- Style: clean clinical dashboard with high readability
- Framework: Tailwind CSS
- Icon set: Lucide

## Color Palette
- Primary 1: `#0B5FFF`
- Primary 2: `#0D3B8A`
- Accent: `#00A3A3`
- Surface: `#F7F9FC`
- Card: `#FFFFFF`
- Text primary: `#1C2430`
- Text muted: `#5B6678`
- Border: `#D7DEEA`
- Success: `#1E9E63`
- Warning: `#D48A00`
- Error: `#C0392B`
- Info: `#2D7FF9`

## Typography
- Heading font: Space Grotesk (600, 700)
- Body font: Source Sans 3 (400, 500, 600)

## Component Library Baseline
- Tailwind utility classes
- Reusable app components:
  - `AuthForm`
  - `RoleGuard`
  - `PlanCard`
  - `ExerciseItemEditor`
  - `VideoLinkInput`
  - `StatusBadge`
  - `AppShell`

## Installation Commands
```bash
# client
npm install
npm install react-router-dom axios lucide-react
npm install -D tailwindcss postcss autoprefixer
```

## Accessibility Notes
- Ensure color contrast for text and semantic states.
- All forms require visible labels and validation messages.
- Buttons/links should include keyboard focus styles.