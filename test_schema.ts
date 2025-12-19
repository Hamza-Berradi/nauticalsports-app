import { PrismaClient } from './backend/src/generated/client';

const prisma = new PrismaClient();

async function verify() {
    console.log('Verifying Schema & Seed Data...');

    // 1. Verify Users
    const users = await prisma.user.findMany({ include: { providerProfile: true } });
    console.log(`- Users found: ${users.length}`);
    const provider = users.find(u => u.email === 'provider@surf.ma');
    if (!provider?.providerProfile?.verificationLevel) throw new Error('Provider verification level missing');
    console.log(`- Provider verification: ${provider.providerProfile.verificationLevel}`);

    // 2. Verify Sports
    const kite = await prisma.sport.findUnique({ where: { name: 'Kitesurfing' } });
    if (!kite?.requiredCerts.includes('IKO Level 1')) throw new Error('Strict sport rules missing');
    console.log(`- Sport rules verified: ${kite.name} requires ${kite.requiredCerts.join(', ')}`);

    // 3. Verify Activity
    const activity = await prisma.activity.findUnique({ 
        where: { slug: 'surf-coaching-beginners' },
        include: { availabilitySlots: true }
    });
    if (!activity) throw new Error('Activity not found');
    if (activity.minLevel !== 'beginner') throw new Error('Strict activity fields missing');
    console.log(`- Activity verified: ${activity.title} (${activity.minLevel} - ${activity.maxLevel})`);

    // 4. Verify Slots
    if (activity.availabilitySlots.length === 0) throw new Error('Availability slots not generated');
    console.log(`- Slots found: ${activity.availabilitySlots.length}`);

    console.log('✅ ALL CHECKS PASSED');
}

verify()
    .catch(e => {
        console.error('❌ VERIFICATION FAILED', e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());
