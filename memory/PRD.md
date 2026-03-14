# Life Command Center - Product Requirements Document

## Original Problem Statement
Build a personal web application called "Life Command Center" - a simple personal command center for one user to manage life priorities, projects, life areas, ideas, and a weekly review. Frontend only, localStorage persistence, no backend needed.

## Architecture
- **Frontend**: React with Tailwind CSS, Shadcn UI components
- **State Management**: React Context API (DataContext)
- **Persistence**: Browser localStorage
- **Styling**: Swiss Zen design system (DM Sans + Inter fonts)

## User Personas
- Single user personal productivity dashboard
- Desktop-first, tablet-friendly

## Core Requirements (Static)
1. Dashboard with overview of priorities, projects, areas, ideas
2. Projects CRUD with seeded data
3. Life Areas CRUD with status tracking
4. Ideas capture and organization
5. Weekly Review form with priorities flowing to Dashboard
6. Export/Import JSON backup functionality
7. Sidebar navigation

## What's Been Implemented (Jan 2026)
- [x] Dashboard page with Top 3 Priorities, Active Projects, Life Areas Needing Attention, Recent Ideas
- [x] Projects page with full CRUD (5 seed projects)
- [x] Life Areas page with full CRUD (8 seed areas)
- [x] Ideas page with full CRUD and category filter (3 seed ideas)
- [x] Weekly Review page with date stamps, priorities flow to Dashboard
- [x] Export/Import JSON functionality
- [x] Sidebar navigation (responsive with mobile drawer)
- [x] LocalStorage persistence for all data
- [x] Swiss Zen design system implementation

### Refinements (Jan 2026)
- [x] Dashboard: Highlighted Top 3 Priorities section (dark border)
- [x] Dashboard: Projects sorted by importance (highest first)
- [x] Dashboard: Life areas sorted by status (critical/needs attention first)
- [x] Dashboard: Last Weekly Review section
- [x] Projects: Added progress_status field (on track/slow/blocked)
- [x] Projects: Added last_updated date field
- [x] Projects: Card-based layout with visual progress indicators
- [x] Weekly Review: Shows previous review for reference
- [x] Weekly Review: Current priorities displayed prominently
- [x] Weekly Review: Review history with expandable details
- [x] UI: Improved spacing and visual hierarchy

### UI Refinements v2 (Jan 2026)
- [x] Dashboard: Clear hierarchy (Priorities → Life Areas → Projects → Ideas)
- [x] Dashboard: Increased spacing between sections (space-y-12)
- [x] Projects: Colored status badges (green=On Track, yellow=Slow, red=Blocked)
- [x] Projects: Card borders colored by progress status
- [x] New "Not Now" page: Store intentionally paused projects/ideas
- [x] Not Now: Simple name + note fields with CRUD

### CEO Focus Layer (Jan 2026)
- [x] Focus Allocation: focus_level field on Projects and Life Areas (high focus, maintain, low focus, not now)
- [x] Dashboard: "This Week's Focus" section with 4 columns showing item counts
- [x] Dashboard: "Quick Answers" section (What deserves attention? What needs maintaining? What is not a priority?)
- [x] Visual hierarchy: High Focus=dark/strongest, Maintain=blue/neutral, Low Focus=gray/subdued, Not Now=dashed/separated
- [x] Projects: Focus level selector in forms, focus header on cards
- [x] Life Areas: Focus level selector in forms, focus header on cards

## P0/P1/P2 Features Remaining
- P2: Keyboard shortcuts for quick actions
- P2: Search across all data
- P2: Archive completed projects/reviews

## Next Tasks
- User testing and feedback collection
