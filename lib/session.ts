import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function requireOrg() {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) throw new Error("UNAUTHENTICATED");

    const orgId = session.user.organizationOid;
    if (!orgId) throw new Error("NO_ORGANIZATION"); // the lazy-create fallback goes here

    return { user: session.user, orgId };
}   