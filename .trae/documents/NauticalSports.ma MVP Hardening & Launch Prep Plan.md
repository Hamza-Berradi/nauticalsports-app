I will execute the **Build → Seed → Trace → Audit** loop as requested.

### **Phase 1: Database & Dummy Data Seeding (Immediate Action)**
1.  **Rewrite `prisma/seed.ts`**:
    *   **Geographic Data**: Add missing regions (Tanger-Tétouan-Al Hoceima, etc.) and cities (Tangier, Tetouan, Marina Smir, M’diq, Agadir, Dakhla).
    *   **Users**: Generate 15 Customers (Tourist/Local/Mixed), 8 Providers (Surf, Kite, Dive, Jet-ski) with specific profiles, and 2 Admins.
    *   **Listings**: Create 20+ realistic listings with diverse sports, locations, prices, and images.
    *   **Bookings**: Generate a mix of Pending, Approved, Rejected, and Past bookings with reviews.
2.  **Execute Seed**: Run `npx prisma db seed` to populate the PostgreSQL database.

### **Phase 2: Full Trace & User Journey Simulation**
1.  **Backend Simulation Script**: Create `backend/test/simulation_journeys.ts` to programmatically execute user flows:
    *   **Customer**: Search -> Filter -> Get Listing Details -> Create Booking Request.
    *   **Provider**: Login -> Dashboard Stats -> Update Listing -> Approve Booking.
    *   **Admin**: Login -> Ban User -> Approve Provider.
2.  **Frontend Code Audit**: Static analysis of critical components (`BookingForm.tsx`, `Navbar.tsx`, `Dashboard`) to ensure API integration is complete and error handling is present.

### **Phase 3: Trace Solo Audit & Bug Fixing**
1.  **Automated Checks**: Run the simulation script to detect 500 errors, logic gaps, or broken flows.
2.  **Manual Code Review**: specific focus on "Silent failures" and "UI not reflecting backend state".
3.  **Fix Blockers**: Immediately resolve any crashes or dead ends found during simulation.

### **Phase 4 & 5: Reporting & Verdict**
1.  **Generate Audit Report**: Compile all findings into the requested format (Blockers, Major, Minor).
2.  **Launch Verdict**: Provide a clear Go/No-Go recommendation based on the audit.

**Next Step:** I will immediately rewrite `prisma/seed.ts` and populate the database.