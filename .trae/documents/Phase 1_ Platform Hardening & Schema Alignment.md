I acknowledge the comprehensive Product Requirements Document. I notice the requirements specify a **Django/Nuxt** stack, but the current active workspace is initialized with **NestJS (Backend)** and **Next.js (Frontend)**. 

**I will proceed by implementing the functional requirements within the current NestJS/Next.js stack to preserve the project state.**

This plan focuses on **Phase 1: Core Domain Entities & Database Hardening**, as the "Strict Domain Entities" and "Sports System" are the foundation for all other features (Bookings, RBAC, Commissions).

### Phase 1: Core Domain & Schema Hardening

#### 1. Database Schema Revolution (Prisma)
We will update `schema.prisma` to strictly enforce the "CORE DOMAIN ENTITIES" and "SPORTS SYSTEM" rules.

*   **New Entities**:
    *   `AvailabilitySlot`: To replace JSON availability. Fields: `instructorId`, `startTime`, `endTime`, `capacity`, `bookedCount`.
    *   `BookingParticipant`: To track individual athletes in a booking. Fields: `name`, `level`, `waiverSigned`.
    *   `CommissionRule`: For the deterministic commission engine. Fields: `targetType` (global/provider/sport), `targetId`, `percentage`, `fixedAmount`.
    *   `IncidentReport`: For safety system. Fields: `severity`, `description`, `resolution`.
    *   `AuditLog`: For logging critical actions (RBAC enforcement).
    *   `Payout`: To track financial flows.

*   **Enhanced Entities**:
    *   **`Sport`**: Add `allowedLevels` (Array), `requiredCerts` (Array), `riskLevel`, `weatherConstraints` (JSON).
    *   **`ProviderProfile`**: Add detailed `onboardingStep` (Enum/Int), `verificationStatus`.
    *   **`Listing` (Activity)**: Add `safetyRules`, `cancellationPolicy`, `minLevel`, `maxLevel`.

#### 2. Migration & Seeding
*   Generate a new Prisma migration to apply these schema changes.
*   Update `prisma/seed.ts` to strictly follow "No generic listings" and "No demo-only logic":
    *   Seed real Sports with strict rules (e.g., Kitesurfing requires "IKO Level 1" for rentals).
    *   Seed Providers with varied onboarding states (Verified vs Pending).

#### 3. Backend Logic Updates (NestJS)
*   **Sports Service**: Implement validation logic for `allowedLevels` and `riskLevel`.
*   **Availability Service**: Create logic to manage `AvailabilitySlots` (prevent double booking).
*   **Audit Interceptor**: Create a global interceptor to write to `AuditLog` for admin actions.

#### 4. Verification
*   Verify schema integrity with `prisma validate`.
*   Verify seeding of complex entities.
*   Test that a Booking cannot be created without valid `AvailabilitySlots`.
