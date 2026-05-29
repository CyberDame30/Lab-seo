-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'Інше',
ALTER COLUMN "currentPrice" DROP DEFAULT;
