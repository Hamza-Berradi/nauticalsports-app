I have analyzed the current codebase and the Product Requirements Document. The project is currently a NestJS backend and Next.js frontend. I will implement the requested features focusing on the "Partner & Affiliate Ecosystem" and "Provider Compliance" as core additions.

Here is the implementation plan:

## 1. Database Schema Updates (Prisma)
I will update `prisma/schema.prisma` to include:
*   **User Roles**: Add `partner` to `UserRole` enum.
*   **Partner Profile**: Create a `PartnerProfile` model to store partner type (Affiliate, Media, Brand, etc.), commission rates, and approval status.
*   **Provider Compliance**: Add `ProviderVerificationLevel` enum (Basic, Verified, Federated, Premium) to `ProviderProfile`.
*   **Booking Financials**: Add fields to `Booking` to track `platformFee`, `affiliateEarnings`, and `providerEarnings` explicitly.
*   **SEO**: Add `slug` fields to `Sport` and `Destination` models for better SEO URLs.

## 2. Backend Logic Implementation
### Partner & Affiliate Module
*   **Registration**: Update `AuthService` to handle Partner registration and auto-create `PartnerProfile`.
*   **Partner Dashboard**: Create a new `PartnersController` to provide endpoints for:
    *   Generating/retrieving referral links.
    *   Viewing traffic stats (visits, conversions).
    *   Viewing earnings (commissions).

### Booking & Commission Logic
*   **Commission Engine**: Update `BookingsService.create` to implement the 15% commission model:
    *   **Total Fee**: 15% deducted from Provider (Provider gets 85%).
    *   **Affiliate Split**: If a referral code is present, allocate 5% (of total price) to the Affiliate.
    *   **Platform Net**: Platform keeps the remaining (10% or 15% depending on affiliate presence).

## 3. Frontend Integration (Initial Phase)
*   **Partner Portal**: Create `/partner/signup` and `/partner/dashboard` routes.
*   **Referral Tracking**: Implement a client-side mechanism to capture `?ref=CODE` from URLs and store it in a cookie to be sent during booking.

I will start by updating the Schema and Backend Logic to establish the foundation.