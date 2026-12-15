import type { Prisma } from "@/generated/prisma/client";

export type PropertyWithContact = Prisma.propertyGetPayload<{ include: { primary_contact: true } }>