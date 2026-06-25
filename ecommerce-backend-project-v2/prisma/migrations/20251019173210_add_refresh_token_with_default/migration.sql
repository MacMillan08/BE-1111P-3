-- AlterTable
ALTER TABLE "users" ALTER COLUMN "hashed_refresh_token" SET DEFAULT ARRAY[]::TEXT[];
