/*
  Warnings:

  - The values [draft,awaiting_payment,confirmed,in_progress,completed,cancelled,disputed] on the enum `BookingStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [global,provider,sport,partner,campaign] on the enum `CommissionTargetType` will be removed. If these variants are still used in the database, this will fail.
  - The values [pending,approved,rejected] on the enum `DocumentStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [identity,insurance,certification,business_license,other] on the enum `DocumentType` will be removed. If these variants are still used in the database, this will fail.
  - The values [low,medium,high,critical] on the enum `IncidentSeverity` will be removed. If these variants are still used in the database, this will fail.
  - The values [reported,investigating,resolved,closed] on the enum `IncidentStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [pending,paid,refunded,disputed] on the enum `PaymentStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [pending,processing,paid,failed] on the enum `PayoutStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [low,medium,high,extreme] on the enum `RiskLevel` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `details` on the `AuditLog` table. All the data in the column will be lost.
  - You are about to drop the column `resource` on the `AuditLog` table. All the data in the column will be lost.
  - You are about to drop the column `resourceId` on the `AuditLog` table. All the data in the column will be lost.
  - You are about to drop the column `timestamp` on the `AuditLog` table. All the data in the column will be lost.
  - You are about to drop the column `activityId` on the `AvailabilitySlot` table. All the data in the column will be lost.
  - You are about to drop the column `bookedCount` on the `AvailabilitySlot` table. All the data in the column will be lost.
  - You are about to drop the column `capacity` on the `AvailabilitySlot` table. All the data in the column will be lost.
  - You are about to drop the column `activityId` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `affiliateEarnings` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `date` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `participants` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `paymentStatus` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `providerEarnings` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `referralCodeId` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `transactionId` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `level` on the `BookingParticipant` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `BookingParticipant` table. All the data in the column will be lost.
  - You are about to drop the column `waiverSigned` on the `BookingParticipant` table. All the data in the column will be lost.
  - You are about to drop the column `targetId` on the `CommissionRule` table. All the data in the column will be lost.
  - You are about to drop the column `reporterId` on the `IncidentReport` table. All the data in the column will be lost.
  - You are about to drop the column `resolution` on the `IncidentReport` table. All the data in the column will be lost.
  - You are about to drop the column `certifications` on the `Instructor` table. All the data in the column will be lost.
  - You are about to drop the column `isVerified` on the `Instructor` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Instructor` table. All the data in the column will be lost.
  - You are about to drop the column `profileImage` on the `Instructor` table. All the data in the column will be lost.
  - You are about to drop the column `activityId` on the `Review` table. All the data in the column will be lost.
  - You are about to drop the column `icon` on the `Sport` table. All the data in the column will be lost.
  - You are about to drop the column `requiredEquipment` on the `Sport` table. All the data in the column will be lost.
  - You are about to drop the column `safetyRules` on the `Sport` table. All the data in the column will be lost.
  - The `allowedLevels` column on the `Sport` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `name` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Activity` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `BlogPost` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Destination` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Gear` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PartnerProfile` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProviderProfile` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ReferralCode` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Wishlist` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[shortId]` on the table `Booking` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[type]` on the table `Sport` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `entity` to the `AuditLog` table without a default value. This is not possible if the table is not empty.
  - Added the required column `entityId` to the `AuditLog` table without a default value. This is not possible if the table is not empty.
  - Added the required column `listingId` to the `AvailabilitySlot` table without a default value. This is not possible if the table is not empty.
  - Added the required column `remainingCapacity` to the `AvailabilitySlot` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalCapacity` to the `AvailabilitySlot` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookedDate` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `commissionRate` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endTime` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `listingId` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `providerNet` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shortId` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startTime` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Made the column `platformFee` on table `Booking` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `fullName` to the `BookingParticipant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `CommissionRule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `IncidentReport` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fullName` to the `Instructor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `currency` to the `Payout` table without a default value. This is not possible if the table is not empty.
  - Added the required column `listingId` to the `Review` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Review` table without a default value. This is not possible if the table is not empty.
  - Made the column `bookingId` on table `Review` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `type` to the `Sport` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Sport` table without a default value. This is not possible if the table is not empty.
  - Added the required column `passwordHash` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "VerificationLevel" AS ENUM ('none', 'basic', 'verified', 'federated', 'premium');

-- CreateEnum
CREATE TYPE "SportType" AS ENUM ('SURF', 'KITESURF', 'SUP', 'DIVE', 'WINDSURF', 'WINGFOIL');

-- CreateEnum
CREATE TYPE "ListingStatus" AS ENUM ('DRAFT', 'PENDING_REVIEW', 'PUBLISHED', 'SUSPENDED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "PaymentProvider" AS ENUM ('CMI', 'STRIPE');

-- CreateEnum
CREATE TYPE "DifficultyLevel" AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT', 'PRO');

-- AlterEnum
BEGIN;
CREATE TYPE "BookingStatus_new" AS ENUM ('DRAFT', 'AWAITING_PAYMENT', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'DISPUTED');
ALTER TABLE "Booking" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Booking" ALTER COLUMN "status" TYPE "BookingStatus_new" USING ("status"::text::"BookingStatus_new");
ALTER TYPE "BookingStatus" RENAME TO "BookingStatus_old";
ALTER TYPE "BookingStatus_new" RENAME TO "BookingStatus";
DROP TYPE "BookingStatus_old";
ALTER TABLE "Booking" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "CommissionTargetType_new" AS ENUM ('GLOBAL', 'SPORT', 'PROVIDER', 'PARTNER', 'CAMPAIGN', 'EVENT');
ALTER TABLE "CommissionRule" ALTER COLUMN "targetType" DROP DEFAULT;
ALTER TABLE "CommissionRule" ALTER COLUMN "targetType" TYPE "CommissionTargetType_new" USING ("targetType"::text::"CommissionTargetType_new");
ALTER TYPE "CommissionTargetType" RENAME TO "CommissionTargetType_old";
ALTER TYPE "CommissionTargetType_new" RENAME TO "CommissionTargetType";
DROP TYPE "CommissionTargetType_old";
ALTER TABLE "CommissionRule" ALTER COLUMN "targetType" SET DEFAULT 'GLOBAL';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "DocumentStatus_new" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');
ALTER TABLE "Document" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Document" ALTER COLUMN "status" TYPE "DocumentStatus_new" USING ("status"::text::"DocumentStatus_new");
ALTER TYPE "DocumentStatus" RENAME TO "DocumentStatus_old";
ALTER TYPE "DocumentStatus_new" RENAME TO "DocumentStatus";
DROP TYPE "DocumentStatus_old";
ALTER TABLE "Document" ALTER COLUMN "status" SET DEFAULT 'PENDING';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "DocumentType_new" AS ENUM ('IDENTITY', 'INSURANCE', 'CERTIFICATION', 'BUSINESS_LICENSE', 'OTHER');
ALTER TABLE "Document" ALTER COLUMN "type" TYPE "DocumentType_new" USING ("type"::text::"DocumentType_new");
ALTER TYPE "DocumentType" RENAME TO "DocumentType_old";
ALTER TYPE "DocumentType_new" RENAME TO "DocumentType";
DROP TYPE "DocumentType_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "IncidentSeverity_new" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');
ALTER TABLE "IncidentReport" ALTER COLUMN "severity" DROP DEFAULT;
ALTER TABLE "IncidentReport" ALTER COLUMN "severity" TYPE "IncidentSeverity_new" USING ("severity"::text::"IncidentSeverity_new");
ALTER TYPE "IncidentSeverity" RENAME TO "IncidentSeverity_old";
ALTER TYPE "IncidentSeverity_new" RENAME TO "IncidentSeverity";
DROP TYPE "IncidentSeverity_old";
ALTER TABLE "IncidentReport" ALTER COLUMN "severity" SET DEFAULT 'LOW';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "IncidentStatus_new" AS ENUM ('REPORTED', 'INVESTIGATING', 'RESOLVED', 'CLOSED');
ALTER TABLE "IncidentReport" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "IncidentReport" ALTER COLUMN "status" TYPE "IncidentStatus_new" USING ("status"::text::"IncidentStatus_new");
ALTER TYPE "IncidentStatus" RENAME TO "IncidentStatus_old";
ALTER TYPE "IncidentStatus_new" RENAME TO "IncidentStatus";
DROP TYPE "IncidentStatus_old";
ALTER TABLE "IncidentReport" ALTER COLUMN "status" SET DEFAULT 'REPORTED';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "PaymentStatus_new" AS ENUM ('PENDING', 'AUTHORIZED', 'CAPTURED', 'FAILED', 'REFUNDED');
ALTER TABLE "Booking" ALTER COLUMN "paymentStatus" DROP DEFAULT;
ALTER TABLE "Payment" ALTER COLUMN "status" TYPE "PaymentStatus_new" USING ("status"::text::"PaymentStatus_new");
ALTER TYPE "PaymentStatus" RENAME TO "PaymentStatus_old";
ALTER TYPE "PaymentStatus_new" RENAME TO "PaymentStatus";
DROP TYPE "PaymentStatus_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "PayoutStatus_new" AS ENUM ('PENDING', 'PROCESSING', 'PAID', 'FAILED', 'HELD');
ALTER TABLE "Payout" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Payout" ALTER COLUMN "status" TYPE "PayoutStatus_new" USING ("status"::text::"PayoutStatus_new");
ALTER TYPE "PayoutStatus" RENAME TO "PayoutStatus_old";
ALTER TYPE "PayoutStatus_new" RENAME TO "PayoutStatus";
DROP TYPE "PayoutStatus_old";
ALTER TABLE "Payout" ALTER COLUMN "status" SET DEFAULT 'PENDING';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "RiskLevel_new" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'EXTREME');
ALTER TABLE "Sport" ALTER COLUMN "riskLevel" DROP DEFAULT;
ALTER TABLE "Sport" ALTER COLUMN "riskLevel" TYPE "RiskLevel_new" USING ("riskLevel"::text::"RiskLevel_new");
ALTER TYPE "RiskLevel" RENAME TO "RiskLevel_old";
ALTER TYPE "RiskLevel_new" RENAME TO "RiskLevel";
DROP TYPE "RiskLevel_old";
ALTER TABLE "Sport" ALTER COLUMN "riskLevel" SET DEFAULT 'MEDIUM';
COMMIT;

-- AlterEnum
ALTER TYPE "UserRole" ADD VALUE 'visitor';

-- DropForeignKey
ALTER TABLE "Activity" DROP CONSTRAINT "Activity_destinationId_fkey";

-- DropForeignKey
ALTER TABLE "Activity" DROP CONSTRAINT "Activity_instructorId_fkey";

-- DropForeignKey
ALTER TABLE "Activity" DROP CONSTRAINT "Activity_providerId_fkey";

-- DropForeignKey
ALTER TABLE "Activity" DROP CONSTRAINT "Activity_sportId_fkey";

-- DropForeignKey
ALTER TABLE "AvailabilitySlot" DROP CONSTRAINT "AvailabilitySlot_activityId_fkey";

-- DropForeignKey
ALTER TABLE "BlogPost" DROP CONSTRAINT "BlogPost_authorId_fkey";

-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_activityId_fkey";

-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_referralCodeId_fkey";

-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_providerId_fkey";

-- DropForeignKey
ALTER TABLE "Gear" DROP CONSTRAINT "Gear_ownerId_fkey";

-- DropForeignKey
ALTER TABLE "IncidentReport" DROP CONSTRAINT "IncidentReport_reporterId_fkey";

-- DropForeignKey
ALTER TABLE "Instructor" DROP CONSTRAINT "Instructor_providerId_fkey";

-- DropForeignKey
ALTER TABLE "PartnerProfile" DROP CONSTRAINT "PartnerProfile_userId_fkey";

-- DropForeignKey
ALTER TABLE "Payout" DROP CONSTRAINT "Payout_providerId_fkey";

-- DropForeignKey
ALTER TABLE "ProviderProfile" DROP CONSTRAINT "ProviderProfile_userId_fkey";

-- DropForeignKey
ALTER TABLE "ReferralCode" DROP CONSTRAINT "ReferralCode_ownerId_fkey";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_activityId_fkey";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_bookingId_fkey";

-- DropForeignKey
ALTER TABLE "Wishlist" DROP CONSTRAINT "Wishlist_activityId_fkey";

-- DropForeignKey
ALTER TABLE "Wishlist" DROP CONSTRAINT "Wishlist_userId_fkey";

-- DropIndex
DROP INDEX "AvailabilitySlot_activityId_idx";

-- DropIndex
DROP INDEX "AvailabilitySlot_instructorId_idx";

-- DropIndex
DROP INDEX "AvailabilitySlot_startTime_endTime_idx";

-- DropIndex
DROP INDEX "Booking_activityId_idx";

-- DropIndex
DROP INDEX "Booking_referralCodeId_idx";

-- DropIndex
DROP INDEX "Booking_userId_idx";

-- DropIndex
DROP INDEX "Review_activityId_idx";

-- DropIndex
DROP INDEX "Review_userId_idx";

-- DropIndex
DROP INDEX "Sport_name_key";

-- AlterTable
ALTER TABLE "AuditLog" DROP COLUMN "details",
DROP COLUMN "resource",
DROP COLUMN "resourceId",
DROP COLUMN "timestamp",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "entity" TEXT NOT NULL,
ADD COLUMN     "entityId" TEXT NOT NULL,
ADD COLUMN     "metadata" JSONB,
ADD COLUMN     "userAgent" TEXT;

-- AlterTable
ALTER TABLE "AvailabilitySlot" DROP COLUMN "activityId",
DROP COLUMN "bookedCount",
DROP COLUMN "capacity",
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "isLocked" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "listingId" TEXT NOT NULL,
ADD COLUMN     "remainingCapacity" INTEGER NOT NULL,
ADD COLUMN     "totalCapacity" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Booking" DROP COLUMN "activityId",
DROP COLUMN "affiliateEarnings",
DROP COLUMN "date",
DROP COLUMN "participants",
DROP COLUMN "paymentStatus",
DROP COLUMN "providerEarnings",
DROP COLUMN "referralCodeId",
DROP COLUMN "transactionId",
ADD COLUMN     "bookedDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "commissionRate" DECIMAL(5,2) NOT NULL,
ADD COLUMN     "currency" TEXT NOT NULL DEFAULT 'MAD',
ADD COLUMN     "endTime" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "listingId" TEXT NOT NULL,
ADD COLUMN     "providerNet" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "referralId" TEXT,
ADD COLUMN     "shortId" TEXT NOT NULL,
ADD COLUMN     "startTime" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'DRAFT',
ALTER COLUMN "platformFee" SET NOT NULL;

-- AlterTable
ALTER TABLE "BookingParticipant" DROP COLUMN "level",
DROP COLUMN "name",
DROP COLUMN "waiverSigned",
ADD COLUMN     "age" INTEGER,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "fullName" TEXT NOT NULL,
ADD COLUMN     "shoeSize" INTEGER,
ADD COLUMN     "signedWaiver" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "weightKg" INTEGER;

-- AlterTable
ALTER TABLE "CommissionRule" DROP COLUMN "targetId",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "partnerId" TEXT,
ADD COLUMN     "providerId" TEXT,
ADD COLUMN     "sportId" TEXT,
ALTER COLUMN "targetType" SET DEFAULT 'GLOBAL';

-- AlterTable
ALTER TABLE "Document" ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "IncidentReport" DROP COLUMN "reporterId",
DROP COLUMN "resolution",
ADD COLUMN     "adminNotes" TEXT,
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "severity" SET DEFAULT 'LOW',
ALTER COLUMN "status" SET DEFAULT 'REPORTED';

-- AlterTable
ALTER TABLE "Instructor" DROP COLUMN "certifications",
DROP COLUMN "isVerified",
DROP COLUMN "name",
DROP COLUMN "profileImage",
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "fullName" TEXT NOT NULL,
ADD COLUMN     "photoUrl" TEXT;

-- AlterTable
ALTER TABLE "Payout" ADD COLUMN     "currency" TEXT NOT NULL,
ADD COLUMN     "reference" TEXT,
ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "Review" DROP COLUMN "activityId",
ADD COLUMN     "isPublic" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "listingId" TEXT NOT NULL,
ADD COLUMN     "providerReply" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "bookingId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Sport" DROP COLUMN "icon",
DROP COLUMN "requiredEquipment",
DROP COLUMN "safetyRules",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "safetyMarkdown" TEXT,
ADD COLUMN     "type" "SportType" NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
DROP COLUMN "allowedLevels",
ADD COLUMN     "allowedLevels" "DifficultyLevel"[],
ALTER COLUMN "riskLevel" SET DEFAULT 'MEDIUM';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "name",
DROP COLUMN "password",
DROP COLUMN "phone",
ADD COLUMN     "customerId" TEXT,
ADD COLUMN     "fullName" TEXT,
ADD COLUMN     "passwordHash" TEXT NOT NULL,
ADD COLUMN     "phoneNumber" TEXT;

-- DropTable
DROP TABLE "Activity";

-- DropTable
DROP TABLE "BlogPost";

-- DropTable
DROP TABLE "Destination";

-- DropTable
DROP TABLE "Gear";

-- DropTable
DROP TABLE "PartnerProfile";

-- DropTable
DROP TABLE "ProviderProfile";

-- DropTable
DROP TABLE "ReferralCode";

-- DropTable
DROP TABLE "Wishlist";

-- DropEnum
DROP TYPE "ActivityDifficulty";

-- DropEnum
DROP TYPE "GearCondition";

-- DropEnum
DROP TYPE "ProviderRegion";

-- DropEnum
DROP TYPE "ProviderVerificationLevel";

-- CreateTable
CREATE TABLE "Provider" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "bio" TEXT,
    "website" TEXT,
    "logoUrl" TEXT,
    "verificationLevel" "VerificationLevel" NOT NULL DEFAULT 'none',
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "onboardingStep" INTEGER NOT NULL DEFAULT 1,
    "adminNotes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Provider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Certification" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "issuingBody" TEXT NOT NULL,
    "validUntil" TIMESTAMP(3),
    "imageUrl" TEXT,
    "instructorId" TEXT,
    "providerId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Certification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Equipment" (
    "id" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "condition" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Equipment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Location" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "coordinates" JSONB,
    "description" TEXT,
    "coverImage" TEXT,
    "images" TEXT[],
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Listing" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" "ListingStatus" NOT NULL DEFAULT 'DRAFT',
    "providerId" TEXT NOT NULL,
    "sportId" TEXT NOT NULL,
    "locationId" TEXT NOT NULL,
    "durationMinutes" INTEGER NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'MAD',
    "capacityPerSession" INTEGER NOT NULL DEFAULT 1,
    "difficultyLevel" "DifficultyLevel" NOT NULL,
    "includedEquipment" TEXT[],
    "requirements" TEXT[],
    "safetyRules" TEXT,
    "cancellationPolicy" TEXT,
    "images" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Listing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Payment" (
    "id" TEXT NOT NULL,
    "bookingId" TEXT NOT NULL,
    "provider" "PaymentProvider" NOT NULL,
    "externalId" TEXT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "currency" TEXT NOT NULL,
    "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Partner" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "PartnerType" NOT NULL DEFAULT 'affiliate',
    "companyName" TEXT,
    "taxId" TEXT,
    "isApproved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Partner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Campaign" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "partnerId" TEXT,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Referral" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "referrerUserId" TEXT,
    "partnerId" TEXT,
    "campaignId" TEXT,
    "clicks" INTEGER NOT NULL DEFAULT 0,
    "conversions" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Referral_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_InstructorToListing" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Provider_userId_key" ON "Provider"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Location_slug_key" ON "Location"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Listing_slug_key" ON "Listing"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Partner_userId_key" ON "Partner"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Campaign_code_key" ON "Campaign"("code");

-- CreateIndex
CREATE UNIQUE INDEX "_InstructorToListing_AB_unique" ON "_InstructorToListing"("A", "B");

-- CreateIndex
CREATE INDEX "_InstructorToListing_B_index" ON "_InstructorToListing"("B");

-- CreateIndex
CREATE UNIQUE INDEX "Booking_shortId_key" ON "Booking"("shortId");

-- CreateIndex
CREATE UNIQUE INDEX "Sport_type_key" ON "Sport"("type");

-- AddForeignKey
ALTER TABLE "Provider" ADD CONSTRAINT "Provider_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Instructor" ADD CONSTRAINT "Instructor_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Certification" ADD CONSTRAINT "Certification_instructorId_fkey" FOREIGN KEY ("instructorId") REFERENCES "Instructor"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AvailabilitySlot" ADD CONSTRAINT "AvailabilitySlot_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_referralId_fkey" FOREIGN KEY ("referralId") REFERENCES "Referral"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payout" ADD CONSTRAINT "Payout_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CommissionRule" ADD CONSTRAINT "CommissionRule_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CommissionRule" ADD CONSTRAINT "CommissionRule_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Partner" ADD CONSTRAINT "Partner_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_partnerId_fkey" FOREIGN KEY ("partnerId") REFERENCES "Partner"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_referrerUserId_fkey" FOREIGN KEY ("referrerUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_partnerId_fkey" FOREIGN KEY ("partnerId") REFERENCES "Partner"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IncidentReport" ADD CONSTRAINT "IncidentReport_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_InstructorToListing" ADD CONSTRAINT "_InstructorToListing_A_fkey" FOREIGN KEY ("A") REFERENCES "Instructor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_InstructorToListing" ADD CONSTRAINT "_InstructorToListing_B_fkey" FOREIGN KEY ("B") REFERENCES "Listing"("id") ON DELETE CASCADE ON UPDATE CASCADE;
