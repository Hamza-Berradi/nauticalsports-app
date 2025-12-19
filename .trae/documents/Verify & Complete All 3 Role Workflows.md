# Comprehensive Role & Dashboard Verification Plan

The goal is to ensure **Customer**, **Provider**, and **Partner** roles are clearly distinguished, each has a clear registration process, and a fully functional dashboard with "full process" logic.

## Role Definitions & Current State

1.  **Customer (The User/Enthusiast)**
    *   **Role**: Books activities, buys gear.
    *   **Registration**: `/register` (Standard form). **Status**: Done.
    *   **Dashboard**: `/dashboard/customer`. **Status**: Needs Verification (Bookings, Reviews, Favorites).

2.  **Provider (The Supplier)**
    *   **Role**: Lists activities, manages inventory, fulfills bookings.
    *   **Registration**: `/provider/signup` (Business details). **Status**: Done (Redesigned).
    *   **Dashboard**: `/dashboard/provider`. **Status**: Done (Stats, Activities, Bookings).

3.  **Partner (The Marketer/Affiliate)**
    *   **Role**: Promotes the platform, earns commission.
    *   **Registration**: **Status**: Missing/Ambiguous. Currently, there is no dedicated "Partner Signup". Users might sign up as a customer and then "become a partner"? Or is it a separate role from the start?
    *   **Dashboard**: `/dashboard/partner`. **Status**: Done (Referrals, Earnings).

## The Gap: Partner Registration
We have `/provider/signup` for Providers. We have `/register` for Customers.
**We do NOT have a dedicated `/partner/signup`** or a clear way for a user to register specifically as an "Affiliate Partner".

## Plan to "Make Sure Everyone Has Full Process"

### 1. Create Dedicated Partner Registration
*   **Action**: Create `src/app/partner/signup/page.tsx`.
*   **Logic**: Similar to Provider signup but tailored for Affiliates (Website URL, Marketing Channel, Payout Method).
*   **Role**: Should assign `role: 'partner'` (or `affiliate`).

### 2. Verify & Polish Customer Dashboard (`/dashboard/customer`)
*   **Action**: Check `src/app/dashboard/customer/page.tsx`.
*   **Needs**: Ensure it shows "My Bookings" clearly, allows leaving reviews (UI), and managing profile. If it's empty/basic, I will enhance it to match the premium quality of the others.

### 3. Verify Provider Dashboard Completeness
*   **Action**: Ensure "My Activities" and "Bookings" management pages exist and look good. (I previously only checked the main overview).

### 4. Navigation & Flow Check
*   **Action**: Ensure the Login/Register pages link to the correct places.
    *   Customer -> `/register`
    *   Provider -> `/provider/signup`
    *   Partner -> `/partner/signup` (New)

## Execution Steps
1.  **Research**: Check `src/app/dashboard/customer` content.
2.  **Create**: `src/app/partner/signup/page.tsx`.
3.  **Enhance**: `src/app/dashboard/customer/page.tsx` (if needed).
4.  **Link**: Update `/partner` landing page to link to `/partner/signup` instead of `/provider/signup`.

I will start by checking the existing Customer dashboard.
