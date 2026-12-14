-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "campaign" (
    "cid" SERIAL NOT NULL,
    "campaign_name" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "org_id" INTEGER NOT NULL,

    CONSTRAINT "campaign_pkey" PRIMARY KEY ("cid")
);

-- CreateTable
CREATE TABLE "default_campaigns" (
    "did" SERIAL NOT NULL,
    "campaign_name" VARCHAR(30) NOT NULL,

    CONSTRAINT "default_campaigns_pkey" PRIMARY KEY ("did")
);

-- CreateTable
CREATE TABLE "default_statuses" (
    "dsid" SERIAL NOT NULL,
    "status_name" VARCHAR(30) NOT NULL,

    CONSTRAINT "default_statuses_pkey" PRIMARY KEY ("dsid")
);

-- CreateTable
CREATE TABLE "organization" (
    "oid" SERIAL NOT NULL,
    "org_name" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "organization_pkey" PRIMARY KEY ("oid")
);

-- CreateTable
CREATE TABLE "primary_contact" (
    "pcid" SERIAL NOT NULL,
    "first_name" VARCHAR(30) NOT NULL,
    "last_name" VARCHAR(30),
    "phone" VARCHAR(30) NOT NULL,
    "email" VARCHAR(255),
    "org_id" INTEGER NOT NULL,

    CONSTRAINT "primary_contact_pkey" PRIMARY KEY ("pcid")
);

-- CreateTable
CREATE TABLE "property" (
    "pid" SERIAL NOT NULL,
    "property_street_address" VARCHAR(30) NOT NULL,
    "property_city" VARCHAR(30) NOT NULL,
    "property_state" VARCHAR(30) NOT NULL,
    "property_postcode" VARCHAR(30) NOT NULL,
    "status_id" INTEGER,
    "campaign_id" INTEGER,
    "org_id" INTEGER NOT NULL,
    "contact_id" INTEGER,

    CONSTRAINT "property_pkey" PRIMARY KEY ("pid")
);

-- CreateTable
CREATE TABLE "status" (
    "sid" SERIAL NOT NULL,
    "status_name" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "org_id" INTEGER NOT NULL,

    CONSTRAINT "status_pkey" PRIMARY KEY ("sid")
);

-- CreateIndex
CREATE UNIQUE INDEX "campaign_org_id_campaign_name_key" ON "campaign"("org_id", "campaign_name");

-- CreateIndex
CREATE UNIQUE INDEX "default_campaigns_campaign_name_key" ON "default_campaigns"("campaign_name");

-- CreateIndex
CREATE UNIQUE INDEX "default_statuses_status_name_key" ON "default_statuses"("status_name");

-- CreateIndex
CREATE UNIQUE INDEX "organization_org_name_key" ON "organization"("org_name");

-- CreateIndex
CREATE UNIQUE INDEX "primary_contact_org_id_email_key" ON "primary_contact"("org_id", "email");

-- CreateIndex
CREATE UNIQUE INDEX "primary_contact_org_id_phone_key" ON "primary_contact"("org_id", "phone");

-- CreateIndex
CREATE UNIQUE INDEX "status_org_id_status_name_key" ON "status"("org_id", "status_name");

-- AddForeignKey
ALTER TABLE "campaign" ADD CONSTRAINT "campaign_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organization"("oid") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "primary_contact" ADD CONSTRAINT "primary_contact_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organization"("oid") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "property" ADD CONSTRAINT "property_campaign_id_fkey" FOREIGN KEY ("campaign_id") REFERENCES "campaign"("cid") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "property" ADD CONSTRAINT "property_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "primary_contact"("pcid") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "property" ADD CONSTRAINT "property_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organization"("oid") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "property" ADD CONSTRAINT "property_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "status"("sid") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "status" ADD CONSTRAINT "status_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organization"("oid") ON DELETE CASCADE ON UPDATE NO ACTION;

