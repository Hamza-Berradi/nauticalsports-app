import { PrismaClient } from './backend/src/generated/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Prisma Client Keys:', Object.keys(prisma));
    
    // Check specific models
    if ('activity' in prisma) console.log('✅ Has activity');
    else console.log('❌ No activity');

    if ('listing' in prisma) console.log('✅ Has listing');
    else console.log('❌ No listing');

    if ('providerProfile' in prisma) console.log('✅ Has providerProfile');
    else console.log('❌ No providerProfile');

    if ('provider' in prisma) console.log('✅ Has provider');
    else console.log('❌ No provider');
}

main().catch(console.error);
