# Analysis of the "Available Adventures" Page

The user wants me to analyze the "Available Adventures" page (likely `src/app/activities/page.tsx` and `FilterSidebar.tsx`) based on the provided screenshot and their expertise.
They want me to:
1.  **Enhance the Look**: Make it more professional, matching the "premium" nautical expert vibe.
2.  **Add More Filters**: The screenshot shows Discipline, Price Range, Skill Level, and Expedition Features. I need to ensure these are implemented and perhaps add more relevant ones (e.g., Duration, Group Size).
3.  **Match Backend & DB**: Ensure the filters actually work by mapping them to backend queries.

## Current State Analysis
*   **`src/app/activities/page.tsx`**:
    *   Fetches activities via `api.get('/activities')`.
    *   Does **client-side filtering** for Sport, Price, and Difficulty. This is "okay" for MVP but not "professional" for a scalable app. Ideally, params should go to the backend.
    *   The UI has a hero section and a grid.
*   **`src/components/FilterSidebar.tsx`**:
    *   Has UI for Discipline, Price, Skill Level, and Features.
    *   Uses `useSearchParams` to manage state.
    *   Fetches facets from `/activities/search/facets` (which seems to be partially implemented or mocked).

## Proposed Enhancements (The "Expert" Touch)

### 1. Visual & UX Polish
*   **Hero Section**: Make it more immersive. The current one is a bit generic. Use a darker, moodier overlay with a high-quality video background if possible, or a parallax image.
*   **Grid Layout**: The cards look okay, but the "No adventures found" state in the screenshot looks a bit plain. I'll style it better.
*   **Sidebar**: The "Filters" header looks a bit disconnected. I'll integrate it better with the page design.

### 2. Advanced Filters (Professional Nautical Context)
As a "Nautical Expert", simple filters aren't enough. We need:
*   **Wind/Swell Conditions** (Mocked for now, but crucial for surfers/kiters).
*   **Duration**: "Half Day", "Full Day", "Multi-day Trip".
*   **Certification**: "IKO Certified", "PADI", "ISA". This builds trust.

### 3. Backend Alignment (The "CTO" Perspective)
*   The current `getActivities` function filters *after* fetching all data.
*   **Improvement**: Pass query parameters directly to the backend: `api.get('/activities', { params: searchParams })`.
*   **Action**: I will update `getActivities` to construct a proper query string and assume the backend *should* handle it. If the backend is limited (I can't change the backend code directly in this turn efficiently without seeing it, but I can verify if I can edit backend files), I will optimize the frontend filtering to be as robust as possible, treating it like a "BFF" (Backend for Frontend) layer.
*   **Wait**: I *can* edit backend files. I see `backend/src/...` in the file tree. I should check `backend/src/activities/activities.controller.ts` or `service.ts` to see if it accepts filters. If not, I should implement them! The user said "match that to the backend and db".

## Plan
1.  **Backend Logic Check**: Read `backend/src/activities/activities.service.ts` (or controller) to see if filtering is implemented.
2.  **Backend Implementation**: If missing, implement filtering logic in the backend (TypeORM/Prisma queries) for:
    *   `minPrice`, `maxPrice`
    *   `sport` (category)
    *   `difficulty`
    *   `duration` (new)
3.  **Frontend Enhancement**:
    *   Update `src/app/activities/page.tsx` to pass params to the backend.
    *   Update `FilterSidebar.tsx` to include "Duration" and "Certification" filters.
    *   Refine the CSS to match the premium dark theme perfectly (fix the "2 Issues" red badge if it's a bug, or just style the page better).

I will start by checking the Backend Activities Service to see what's actually supported.
