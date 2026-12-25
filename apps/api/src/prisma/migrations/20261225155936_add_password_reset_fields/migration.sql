-- AlterTable
ALTER TABLE "User" ADD COLUMN     "resetPasswordExpiresAt" TIMESTAMP(3),
ADD COLUMN     "resetPasswordTokenHash" TEXT;

-- CreateIndex
CREATE INDEX "User_resetPasswordTokenHash_idx" ON "User"("resetPasswordTokenHash");
