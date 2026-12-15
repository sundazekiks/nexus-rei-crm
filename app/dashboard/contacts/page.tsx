import { Skeleton } from "@/components/ui/skeleton"
import Contacts from "@/lib/dashboard/contacts-page"
import { Suspense } from "react"
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contacts"
}
export default async function Page() {

    return (<div>
        <Suspense fallback={<Skeleton></Skeleton>}>
            <Contacts />
        </Suspense>
    </div>)
}