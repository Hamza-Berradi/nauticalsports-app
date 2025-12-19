I have thoroughly analyzed the current state of the NauticalSports.ma platform and identified the key areas requiring attention to fulfill the "DESIGN, IMPLEMENT, CONNECT, TEST, AND HARDEN" mandate.

### 1. Design & Configuration (Already mostly in place)

* **Status**: The project has a solid monorepo-like structure with a NestJS backend and Next.js App Router frontend.

* **Database**: The Prisma schema is comprehensive, covering Users, Partners, Activities, Bookings, and Financials.

* **Action**: No major structural changes needed. I will ensure environment variables are correctly templated.

### 2. Connect: Frontend-Backend Integration (Critical Fixes)

* **Issue**: The frontend API client (`frontend/src/lib/api.ts`) defines `id` as `number`, but the backend uses UUIDs (`string`). This will cause runtime failures.

* **Action**: I will update all frontend interfaces (`User`, `Activity`, `Booking`, etc.) to use `string` for IDs.

* **Authentication**: I will implement an Axios interceptor in `api.ts` to automatically attach the JWT token from local storage to every request, ensuring secure communication.

### 3. Implement: Business Logic Refinement

* **Commissions**: The `BookingsService` already contains logic for splitting payments (Provider 85%, Affiliate %, Platform remainder). I will review this to ensure it aligns with the `CommissionRule` entity in the schema for more dynamic configuration in the future.

* **Payments**: The `PaymentsService` is currently a mock. I will keep it as a mock for now (as requested for development) but add better logging and error handling to simulate real-world scenarios.

### 4. Harden: Security & Robustness

* **Backend Security**: I will install and configure `helmet` for HTTP header security and `nestjs-throttler` (or similar) for rate limiting to prevent abuse.

* **Validation**: I will ensure global validation pipes are correctly stripping and validating input data.

* **Error Handling**: I will implement a global exception filter in the backend to return standardized error responses to the frontend.

### 5. Test: Verification

* **Smoke Test**: I will create a robust E2E test script (likely extending `test_login.ts`) to verify the critical path:

  1. Register/Login a user.
  2. Search for activities.
  3. Create a booking with a referral code.
  4. Verify commission splits in the database.

### Execution Plan

1. **Fix Types**: Update `frontend/src/lib/api.ts`.
2. **Auth Connect**: Add JWT interceptor.
3. **Harden**: Install security packages and configure global filters.
4. **Verify**: Run the smoke test sequence.

