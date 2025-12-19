import { PrismaClient } from './backend/src/generated/client';

const prisma = new PrismaClient();

async function testBookingFlow() {
    console.log('Testing Booking Flow...');

    // 1. Get a Customer and an Activity with Slots
    const customer = await prisma.user.findUnique({ where: { email: 'customer@demo.com' } });
    if (!customer) throw new Error('Customer not found');

    const activity = await prisma.activity.findUnique({
        where: { slug: 'surf-coaching-beginners' },
        include: { availabilitySlots: true }
    });
    if (!activity || activity.availabilitySlots.length === 0) throw new Error('Activity or slots not found');

    const slot = activity.availabilitySlots[0];
    console.log(`- Selected Slot: ${slot.startTime} (Capacity: ${slot.capacity}, Booked: ${slot.bookedCount})`);

    // 2. Simulate Booking Payload
    const bookingData = {
        activityId: activity.id,
        slotId: slot.id,
        participants: 2,
        totalPrice: 500, // 250 * 2
        date: slot.startTime,
        participantsDetails: [
            { name: 'Alice', level: 'beginner' },
            { name: 'Bob', level: 'beginner' }
        ]
    };

    // 3. Call Service Logic (Simulated via Direct DB calls to mirror Service)
    // In a real e2e test we'd hit the API, but here we test the logic structure
    
    // a. Check Availability
    if (slot.bookedCount + bookingData.participants > slot.capacity) {
        throw new Error('Availability check failed');
    }

    // b. Create Transaction
    const booking = await prisma.$transaction(async (tx) => {
        // Lock Slot
        await tx.availabilitySlot.update({
            where: { id: slot.id },
            data: { bookedCount: { increment: bookingData.participants } }
        });

        // Create Booking
        return await tx.booking.create({
            data: {
                date: bookingData.date,
                participants: bookingData.participants,
                totalPrice: bookingData.totalPrice,
                providerEarnings: bookingData.totalPrice * 0.85,
                platformFee: bookingData.totalPrice * 0.15,
                status: 'confirmed',
                paymentStatus: 'paid',
                user: { connect: { id: customer.id } },
                activity: { connect: { id: activity.id } },
                bookingParticipants: {
                    create: bookingData.participantsDetails.map(p => ({
                        name: p.name,
                        level: p.level,
                        waiverSigned: true
                    }))
                }
            },
            include: { bookingParticipants: true }
        });
    });

    console.log(`- Booking Created: ${booking.id}`);
    console.log(`- Participants: ${booking.bookingParticipants.map(p => p.name).join(', ')}`);

    // 4. Verify Slot Update
    const updatedSlot = await prisma.availabilitySlot.findUnique({ where: { id: slot.id } });
    console.log(`- Updated Slot Booked Count: ${updatedSlot?.bookedCount} (Expected: ${slot.bookedCount + 2})`);

    if (updatedSlot?.bookedCount !== slot.bookedCount + 2) {
        throw new Error('Slot booked count not updated correctly');
    }

    console.log('✅ BOOKING FLOW LOGIC VERIFIED');
}

testBookingFlow()
    .catch(e => {
        console.error('❌ TEST FAILED', e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());
