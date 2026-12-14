-- AlterTable
ALTER TABLE "account" ADD COLUMN     "organizationOid" INTEGER;

-- AddForeignKey
ALTER TABLE "account" ADD CONSTRAINT "account_organizationOid_fkey" FOREIGN KEY ("organizationOid") REFERENCES "organization"("oid") ON DELETE SET NULL ON UPDATE CASCADE;
