I will proceed with the **Django/Nuxt 3 re-platforming**, placing immediate priority on the **Core Domain Implementation** as requested.

### **Step 1: Backend Infrastructure (Django)**
1.  **Clean Slate**: Archive legacy code to `_legacy_backup`.
2.  **Project Init**: Initialize `nautical_backend` with Django & DRF.
3.  **Database**: Configure SQLite for rapid MVP development (switchable to Postgres via env vars).

### **Step 2: Core Domain Implementation (The Priority)**
I will implement the following strictly-typed models in `backend/core/models.py`:

*   **`User`**: Extended AbstractUser with `role` (Customer, Provider, Admin, Partner).
*   **`Sport`**: Includes `allowed_levels`, `required_certs`, and `is_mechanized` (to strictly **BLOCK** boats/yachts/cruises logic).
*   **`Provider`**: With `verification_status` and `provider_type` (School, Club, etc.).
*   **`Listing`**: The "Bookable Unit". Must link to a `Sport` and `Location`.
    *   *Validation Rule*: Listings for "Boats" or "Cruises" will be rejected at the model level.
*   **`AvailabilitySlot`**: Time-bounded slots linked to Instructors/Resources to prevent double-booking.
*   **`Booking`**:
    *   **Status Workflow**: `DRAFT` → `AWAITING_PAYMENT` → `CONFIRMED` → `COMPLETED`.
    *   **Commission**: Fields to store calculated `platform_fee` and `provider_payout`.

### **Step 3: Verification**
*   I will write a seed script to generate:
    1.  One Verified Provider (Surf School).
    2.  One valid Sport (Surfing).
    3.  One Listing with Availability.
    4.  One successful End-to-End Booking.

*This ensures the data architecture is solid before we touch the UI.*