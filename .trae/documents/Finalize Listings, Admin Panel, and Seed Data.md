I will finalize the **Listings System** and **Admin Panel** to ensure the platform is production-ready and testable.

### 1. Enhanced Listing Creation (Frontend)
I will update the "Create Expedition" form (`activities/new/page.tsx`) to support the new enterprise fields:
*   **Instructor Selection**: Dropdown to assign a specific verified instructor to the activity.
*   **Safety & Logistics**: Dedicated fields for `safetyInfo`, `cancellationPolicy`, and `equipmentIncluded`.
*   **Data Connection**: The form will now fetch the provider's actual instructors instead of using placeholder data.

### 2. Admin Dashboard (Frontend)
I will create the **Admin Console** (`dashboard/admin/page.tsx`) to enable the manual verification workflow:
*   **Pending Providers List**: View providers waiting for approval.
*   **Verification Actions**: "Approve" (activates account) or "Reject" (with reason).
*   **Document Review**: (If time permits) View uploaded documents before approving.

### 3. Seed Data (Backend)
I will create a `prisma/seed.ts` script to populate the database with the mandatory MVP data:
*   **3 Sports**: Kitesurf, Surf, Scuba Diving (with correct slugs and icons).
*   **3 Destinations**: Dakhla (South), Taghazout (Atlantic), Essaouira (Windy City).
*   **Initial Admin User**: To allow immediate testing of the admin panel.

This ensures all "Missing Elements" are built and the "MVP Requirements" are met with real data.