-- AlterTable
ALTER TABLE "user" ADD COLUMN     "organizationOid" INTEGER;

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_organizationOid_fkey" FOREIGN KEY ("organizationOid") REFERENCES "organization"("oid") ON DELETE SET NULL ON UPDATE CASCADE;
