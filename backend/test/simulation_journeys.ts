import { PrismaClient, BookingStatus, PaymentStatus } from '../src/generated/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🚀 Starting Full Journey Simulation...');

    // ------------------------------------------------------------------
    // 1. CUSTOMER JOURNEY
    // ------------------------------------------------------------------
    console.log('\n👤 simulating CUSTOMER Journey...');
    
    // 1.1 Login / Find Customer
    const customer = await prisma.user.findFirst({
        where: { role: 'customer' },
    });
    if (!customer) throw new Error('No customer found');
    console.log(`   > Logged in as: ${customer.fullName} (${customer.email})`);

    // 1.2 Search Listings (e.g. Surfing in Taghazout)
    console.log('   > Searching for Surfing in Taghazout...');
    const listings = await prisma.listing.findMany({
        where: {
            sport: { name: 'Surfing' },
            location: { name: 'Taghazout' },
            status: 'PUBLISHED'
        },
        include: { availabilitySlots: true }
    });
    console.log(`   > Found ${listings.length} listings.`);

    if (listings.length === 0) {
        console.warn('   ⚠️ No listings found for simulation. Skipping booking.');
        return;
    }

    const selectedListing = listings[0];
    console.log(`   > Selected: ${selectedListing.title} (${selectedListing.price} MAD)`);

    // 1.3 Check Availability
    const slot = selectedListing.availabilitySlots.find(s => s.remainingCapacity > 0);
    if (!slot) {
        console.warn('   ⚠️ No slots available for this listing.');
        return;
    }
    console.log(`   > Found slot: ${slot.startTime.toISOString()} (Seats: ${slot.remainingCapacity})`);

    // 1.4 Create Booking
    console.log('   > Requesting Booking...');
    const totalPrice = Number(selectedListing.price) * 2; // 2 pax
    
    const booking = await prisma.$transaction(async (tx) => {
        // Decrement slot
        await tx.availabilitySlot.update({
            where: { id: slot.id },
            data: { remainingCapacity: { decrement: 2 } }
        });

        // Create Booking
        const b = await tx.booking.create({
            data: {
                shortId: `SIM-${Date.now()}`,
                bookedDate: new Date(),
                startTime: slot.startTime,
                endTime: slot.endTime,
                totalPrice: totalPrice,
                commissionRate: 15,
                platformFee: totalPrice * 0.15,
                providerNet: totalPrice * 0.85,
                status: BookingStatus.CONFIRMED,
                userId: customer.id,
                listingId: selectedListing.id,
                participants: {
                    create: [
                        { fullName: customer.fullName || 'Me', signedWaiver: true },
                        { fullName: 'Friend', signedWaiver: true }
                    ]
                }
            }
        });

        // Payment
        await tx.payment.create({
            data: {
                bookingId: b.id,
                amount: totalPrice,
                currency: 'MAD',
                provider: 'CMI',
                externalId: `sim_pay_${Date.now()}`,
                status: PaymentStatus.CAPTURED
            }
        });

        return b;
    });

    console.log(`   > ✅ Booking Created! ID: ${booking.shortId} | Status: ${booking.status}`);


    // ------------------------------------------------------------------
    // 2. PROVIDER JOURNEY
    // ------------------------------------------------------------------
    console.log('\n🧑‍🏫 simulating PROVIDER Journey...');
    
    const providerUser = await prisma.user.findFirst({
        where: { providerProfile: { id: selectedListing.providerId } },
        include: { providerProfile: true }
    });
    
    if (!providerUser) throw new Error('Provider not found');
    console.log(`   > Logged in as Provider: ${providerUser.fullName} (${providerUser.providerProfile?.businessName})`);

    // 2.1 View Bookings
    const providerBookings = await prisma.booking.findMany({
        where: { listing: { providerId: providerUser.providerProfile!.id } },
        orderBy: { createdAt: 'desc' },
        take: 5
    });
    console.log(`   > Recent Bookings: ${providerBookings.length}`);
    const myBooking = providerBookings.find(b => b.id === booking.id);
    if (myBooking) {
        console.log(`   > ✅ Verified new booking ${myBooking.shortId} appears in dashboard.`);
    } else {
        console.error('   ❌ Booking NOT found in provider dashboard.');
    }

    // 2.2 Check Revenue
    const revenue = providerBookings.reduce((sum, b) => sum + Number(b.providerNet), 0);
    console.log(`   > Total Estimated Net Revenue: ${revenue} MAD`);


    // ------------------------------------------------------------------
    // 3. ADMIN JOURNEY
    // ------------------------------------------------------------------
    console.log('\n🛡️ simulating ADMIN Journey...');
    const admin = await prisma.user.findFirst({ where: { role: 'admin' } });
    if (!admin) console.warn('   ⚠️ No admin found.');
    else console.log(`   > Logged in as Admin: ${admin.fullName}`);

    const totalPlatformFees = await prisma.booking.aggregate({
        _sum: { platformFee: true }
    });
    console.log(`   > Total Platform Earnings: ${totalPlatformFees._sum.platformFee} MAD`);

    console.log('\n✅ SIMULATION COMPLETE. System seems healthy.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
