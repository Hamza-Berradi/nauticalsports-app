/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `Destination` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[slug]` on the table `Sport` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `Destination` table without a default value. This is not possible if the table is not empty.
  - Added the required column `slug` to the `Sport` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PartnerType" AS ENUM ('affiliate', 'marketing', 'media', 'brand', 'institutional');

-- CreateEnum
CREATE TYPE "ProviderVerificationLevel" AS ENUM ('basic', 'verified', 'federated', 'premium');

-- AlterEnum
ALTER TYPE "UserRole" ADD VALUE 'partner';

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "affiliateEarnings" DECIMAL(10,2),
ADD COLUMN     "platformFee" DECIMAL(10,2);

-- AlterTable
ALTER TABLE "Destination" ADD COLUMN     "slug" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ProviderProfile" ADD COLUMN     "verificationLevel" "ProviderVerificationLevel" NOT NULL DEFAULT 'basic';

-- AlterTable
ALTER TABLE "Sport" ADD COLUMN     "slug" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "PartnerProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "PartnerType" NOT NULL DEFAULT 'affiliate',
    "companyName" TEXT,
    "website" TEXT,
    "commissionRate" DECIMAL(5,2) NOT NULL DEFAULT 5.0,
    "isApproved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PartnerProfile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PartnerProfile_userId_key" ON "PartnerProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Destination_slug_key" ON "Destination"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Sport_slug_key" ON "Sport"("slug");

-- AddForeignKey
ALTER TABLE "PartnerProfile" ADD CONSTRAINT "PartnerProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
