# Clarification & Plan: Providers vs. Partners (Affiliates)

You've clarified the distinction perfectly:
*   **Provider**: The actual service provider (Schools, Instructors) who lists activities.
*   **Partner (Affiliate)**: Marketers, Travel Agencies, Freelancers, Hotels who *market* the platform and earn a commission via referral links/codes.

## Current State Analysis
I checked `src/app/dashboard/partner/page.tsx`. It **already has** some of this logic implemented!
*   It fetches `/referrals/stats`.
*   It has a "Generate Link" button calling `/referrals/generate`.
*   It calculates commission (mocked at 10%).
*   It displays a referral code and link.

## Missing Pieces & Refinement Plan
To make this "run perfectly" and cover the "full logic" as requested:

1.  **Backend Verification (Assumption)**:
    *   The frontend calls `/referrals/stats` and `/referrals/generate`. I need to ensure the **Partner Dashboard** handles the case where these endpoints might be missing or return empty data (similar to how I fixed the Provider dashboard).
    *   Currently, the `useEffect` has a basic `.catch()`, but I should add robust fallback data so you can see the UI in action even without a live backend referral system.

2.  **Referral Logic Implementation (Frontend Side)**:
    *   The frontend needs to *capture* the referral code when a user visits the site.
    *   I need to check `src/app/layout.tsx` or a global component (`ClientRefTracker.tsx` was seen in the file list earlier) to ensure it reads `?ref=CODE` from the URL and stores it in `localStorage` or cookies. This is crucial for attribution.

3.  **Partner Dashboard Polish**:
    *   Ensure the "Generate Link" button works visually (loading states).
    *   Add a "Withdrawal" or "Payout" placeholder section, as partners making profit will want to know how to get paid.

## Plan
1.  **Check/Update `ClientRefTracker`**: Ensure `src/components/ClientRefTracker.tsx` exists and correctly captures the `?ref=` parameter from the URL to `localStorage`.
2.  **Enhance Partner Dashboard**: Update `src/app/dashboard/partner/page.tsx` with:
    *   Robust error handling (fallback data for demo).
    *   Clearer "Commission" visualization.
    *   A "Payouts" section (UI only for now) to complete the "profit" logic visualization.

I will start by checking the `ClientRefTracker` to ensure the "affiliate link" part actually works.
