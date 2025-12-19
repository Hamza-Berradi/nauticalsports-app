import { PrismaClient, UserRole, VerificationLevel, RiskLevel, SportType, ListingStatus, BookingStatus, PaymentStatus, DifficultyLevel } from '../backend/src/generated/client'

const prisma = new PrismaClient()

// --- HELPER FUNCTIONS ---
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const addDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};

// --- CONSTANTS ---
const ADMIN_PASSWORD_HASH = '$2b$10$Ht/iDgoWLJBrAm5rDBH8.O1pSFVY1Mbi0n3J.lrHHGiOjevnN.V7G'; // "password123"

const CITIES = [
    { name: 'Tangier', city: 'Tangier', desc: 'Gateway to Africa.', lat: 35.7595, lng: -5.8340 },
    { name: 'Tetouan', city: 'Tetouan', desc: 'The White Dove.', lat: 35.5785, lng: -5.3684 },
    { name: 'Marina Smir', city: 'Marina Smir', desc: 'Luxury marina.', lat: 35.7333, lng: -5.3333 },
    { name: 'M\'diq', city: 'M\'diq', desc: 'Charming coastal town.', lat: 35.6858, lng: -5.3236 },
    { name: 'Agadir', city: 'Agadir', desc: 'Famous for its beach.', lat: 30.4278, lng: -9.5981 },
    { name: 'Taghazout', city: 'Taghazout', desc: 'Surf anchor point.', lat: 30.5426, lng: -9.7112 },
    { name: 'Dakhla', city: 'Dakhla', desc: 'Kitesurfing paradise.', lat: 23.7142, lng: -15.9579 },
    { name: 'Essaouira', city: 'Essaouira', desc: 'Windy city.', lat: 31.5085, lng: -9.7595 },
];

const SPORTS_DATA = [
    { type: SportType.SURF, name: 'Surfing', risk: RiskLevel.MEDIUM, levels: [DifficultyLevel.BEGINNER, DifficultyLevel.INTERMEDIATE, DifficultyLevel.ADVANCED, DifficultyLevel.PRO] },
    { type: SportType.KITESURF, name: 'Kitesurfing', risk: RiskLevel.HIGH, levels: [DifficultyLevel.BEGINNER, DifficultyLevel.INTERMEDIATE, DifficultyLevel.ADVANCED, DifficultyLevel.PRO] },
    { type: SportType.DIVE, name: 'Diving', risk: RiskLevel.HIGH, levels: [DifficultyLevel.BEGINNER, DifficultyLevel.ADVANCED] },
    { type: SportType.WINDSURF, name: 'Windsurfing', risk: RiskLevel.MEDIUM, levels: [DifficultyLevel.BEGINNER, DifficultyLevel.INTERMEDIATE] },
    { type: SportType.SUP, name: 'Stand Up Paddle', risk: RiskLevel.LOW, levels: [DifficultyLevel.BEGINNER, DifficultyLevel.INTERMEDIATE] },
    { type: SportType.WINGFOIL, name: 'Wing Foil', risk: RiskLevel.HIGH, levels: [DifficultyLevel.BEGINNER, DifficultyLevel.INTERMEDIATE] },
];

async function main() {
    console.log('🌱 Starting Seed...');

    // 1. SEED LOCATIONS
    console.log('📍 Seeding Locations...');
    const locations = [];
    for (const city of CITIES) {
        locations.push(await prisma.location.upsert({
            where: { slug: city.name.toLowerCase().replace(/[^a-z0-9]/g, '-') },
            update: { coordinates: { lat: city.lat, lng: city.lng } },
            create: {
                name: city.name,
                city: city.city,
                slug: city.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
                description: city.desc,
                coverImage: `https://source.unsplash.com/random/800x600/?${city.name},morocco,ocean`,
                coordinates: { lat: city.lat, lng: city.lng }
            }
        }));
    }

    // 2. SEED SPORTS
    console.log('🏄 Seeding Sports...');
    const sports = [];
    for (const s of SPORTS_DATA) {
        sports.push(await prisma.sport.upsert({
            where: { type: s.type },
            update: {},
            create: {
                type: s.type,
                name: s.name,
                slug: s.name.toLowerCase().replace(/ /g, '-'),
                allowedLevels: s.levels,
                requiredCerts: [],
                riskLevel: s.risk
            }
        }));
    }

    // 3. SEED USERS (ADMINS)
    console.log('🛡️ Seeding Admins...');
    await prisma.user.upsert({
        where: { email: 'admin@nauticalsports.ma' },
        update: {},
        create: {
            email: 'admin@nauticalsports.ma',
            fullName: 'Super Admin',
            passwordHash: ADMIN_PASSWORD_HASH,
            role: UserRole.admin,
            phoneNumber: '+212600000000'
        }
    });

    // 4. SEED USERS (PROVIDERS)
    console.log('🧑‍🏫 Seeding Providers...');
    const providerConfigs = [
        { type: SportType.SURF, count: 2, cities: ['Taghazout', 'Agadir', 'Essaouira'] },
        { type: SportType.KITESURF, count: 2, cities: ['Dakhla'] },
        { type: SportType.DIVE, count: 2, cities: ['Tetouan', 'Marina Smir', 'M\'diq'] },
        // Mapping Jet-ski/Kayak to SUP or similar for now as strict enum prevents others
        { type: SportType.SUP, count: 2, cities: ['Tangier', 'M\'diq'] }, 
    ];

    const providers = [];
    let pIdx = 1;

    for (const config of providerConfigs) {
        const sport = sports.find(s => s.type === config.type);
        for (let i = 0; i < config.count; i++) {
            const city = randomElement(config.cities);
            const email = `provider${pIdx}@${config.type.toLowerCase()}.ma`;
            
            const p = await prisma.user.upsert({
                where: { email },
                update: {},
                create: {
                    email,
                    fullName: `${sport?.name} Pro ${pIdx}`,
                    passwordHash: ADMIN_PASSWORD_HASH,
                    role: UserRole.provider,
                    phoneNumber: `+2126${randomInt(10000000, 99999999)}`,
                    providerProfile: {
                        create: {
                            businessName: `${city} ${sport?.name} Center ${pIdx}`,
                            bio: `Premier ${sport?.name} experience in ${city}.`,
                            isVerified: true,
                            verificationLevel: Math.random() > 0.3 ? VerificationLevel.verified : VerificationLevel.basic,
                            onboardingStep: 5,
                            logoUrl: `https://source.unsplash.com/random/200x200/?logo,${sport?.name}`,
                        }
                    }
                },
                include: { providerProfile: true }
            });
            providers.push({ user: p, mainSport: sport, city: city });
            pIdx++;
        }
    }

    // 5. SEED USERS (CUSTOMERS)
    console.log('👥 Seeding Customers...');
    const customers = [];
    const customerProfiles = [
        ...Array(5).fill('tourist'),
        ...Array(5).fill('local'),
        ...Array(5).fill('mixed')
    ];

    let cIdx = 1;
    for (const profile of customerProfiles) {
        const isTourist = profile === 'tourist';
        const email = `customer${cIdx}@${profile}.com`;
        const name = isTourist ? `John Tourist ${cIdx}` : `Ahmed Local ${cIdx}`;
        
        const c = await prisma.user.upsert({
            where: { email },
            update: {},
            create: {
                email,
                fullName: name,
                passwordHash: ADMIN_PASSWORD_HASH,
                role: UserRole.customer,
                phoneNumber: `+2126${randomInt(10000000, 99999999)}`,
                isSuspended: false,
            }
        });
        customers.push(c);
        cIdx++;
    }

    // 6. SEED LISTINGS
    console.log('📋 Seeding Listings...');
    const listings = [];
    
    for (const provider of providers) {
        if (!provider.user.providerProfile) continue;

        const numListings = randomInt(2, 3);
        const loc = locations.find(d => d.name === provider.city);

        for (let i = 0; i < numListings; i++) {
            const isLesson = i === 0;
            const title = isLesson 
                ? `${provider.mainSport?.name} Lesson for Beginners`
                : `Guided ${provider.mainSport?.name} Tour`;
            
            const slug = `${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${provider.user.id.substring(0,4)}-${i}`;
            
            const lst = await prisma.listing.upsert({
                where: { slug },
                update: {},
                create: {
                    slug,
                    title,
                    description: `Experience the best of ${provider.city}.`,
                    price: randomInt(200, 2000),
                    difficultyLevel: isLesson ? DifficultyLevel.BEGINNER : DifficultyLevel.INTERMEDIATE,
                    durationMinutes: randomInt(60, 240),
                    capacityPerSession: randomInt(4, 12),
                    status: ListingStatus.PUBLISHED,
                    providerId: provider.user.providerProfile.id,
                    sportId: provider.mainSport!.id,
                    locationId: loc!.id,
                    images: [`https://source.unsplash.com/random/800x600/?${provider.mainSport?.name},${provider.city}`],
                    cancellationPolicy: 'Free cancellation up to 24h before.',
                }
            });
            listings.push(lst);

            // Availability Slots
            const today = new Date();
            for (let d = 1; d <= 14; d++) {
                const date = addDays(today, d);
                date.setHours(10, 0, 0, 0);
                
                await prisma.availabilitySlot.create({
                    data: {
                        listingId: lst.id,
                        startTime: date,
                        endTime: new Date(date.getTime() + 2 * 3600000),
                        totalCapacity: lst.capacityPerSession,
                        remainingCapacity: lst.capacityPerSession,
                    }
                });
            }
        }
    }

    // 7. SEED BOOKINGS
    console.log('📅 Seeding Bookings...');
    const bookingStatuses = [BookingStatus.CONFIRMED, BookingStatus.COMPLETED, BookingStatus.CANCELLED, BookingStatus.DRAFT];
    
    for (const customer of customers) {
        const numBookings = randomInt(1, 3);
        
        for (let i = 0; i < numBookings; i++) {
            const listing = randomElement(listings);
            const status = randomElement(bookingStatuses);
            const isPast = status === BookingStatus.COMPLETED;
            
            const date = isPast ? addDays(new Date(), -randomInt(1, 30)) : addDays(new Date(), randomInt(1, 14));
            const participantsCount = randomInt(1, 3);
            const totalPrice = Number(listing.price) * participantsCount;

            const booking = await prisma.booking.create({
                data: {
                    shortId: `BK-${Math.random().toString(36).substring(7).toUpperCase()}`,
                    bookedDate: new Date(),
                    startTime: date,
                    endTime: new Date(date.getTime() + 2 * 3600000),
                    totalPrice: totalPrice,
                    status: status,
                    userId: customer.id,
                    listingId: listing.id,
                    commissionRate: 15.0,
                    platformFee: totalPrice * 0.15,
                    providerNet: totalPrice * 0.85,
                    participants: {
                        create: Array(participantsCount).fill(0).map((_, idx) => ({
                            fullName: idx === 0 ? customer.fullName || 'Guest' : `Guest ${idx + 1}`,
                            signedWaiver: true
                        }))
                    }
                }
            });

            if (status === BookingStatus.COMPLETED) {
                await prisma.review.create({
                    data: {
                        rating: randomInt(3, 5),
                        comment: 'Amazing experience!',
                        userId: customer.id,
                        listingId: listing.id,
                        bookingId: booking.id
                    }
                });
            }
        }
    }

    console.log('✅ Seeding Completed Successfully!');
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
