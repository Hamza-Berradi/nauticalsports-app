I have audited the current codebase against the PRD and identified key missing elements in the **Provider System** and **Listings System**. I will now proceed to implement these enhancements to meet the "Production-Ready" requirements.

Here is the implementation plan:

## 1. Schema Enhancements (Prisma)
I will update `prisma/schema.prisma` to include:
*   **Instructor Model**: New model linked to `ProviderProfile` to manage instructor profiles (certifications, bio, languages).
*   **Document Model**: New model for uploading and verifying legal/insurance documents for providers.
*   **Activity Enhancements**:
    *   Add `cancellationPolicy` (String/Enum).
    *   Add `safetyInfo` (String/JSON).
    *   Add `equipmentIncluded` (String[]).
    *   Add relation to `Instructor` (optional, as some activities are self-guided or general).
*   **Provider Profile Enhancements**:
    *   Add `insuranceExpiry` (DateTime).
    *   Add `federationMemberID` (String).
    *   Add `onboardingStep` (Int) to track the multi-step onboarding flow.

## 2. Backend Logic (NestJS)
*   **ProvidersService**:
    *   Implement methods for `createInstructor`, `uploadDocument` (mocked storage for now, but DB entry created).
    *   Implement `updateOnboardingStep` to manage the state machine of provider verification.
*   **ActivitiesService**:
    *   Update `create` and `update` to handle new fields (`cancellationPolicy`, `safetyInfo`, etc.).
*   **AdminService (New)**:
    *   Create a simple `AdminController` to list pending providers and `approve` or `reject` them.

## 3. Frontend Updates (Next.js)
*   **Provider Dashboard**:
    *   Update the "Listings Manager" to include the new fields.
    *   (Time permitting) Add a "Documents" tab to show the status of uploaded documents.

I will start by updating the Schema to support these new data requirements.