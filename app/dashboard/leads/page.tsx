import { Skeleton } from "@/components/ui/skeleton"
import Properties from "@/lib/dashboard/properties-page"
import { Suspense } from "react"
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Leads"
}
export default function Page() {
    return (<div>
        <Suspense fallback={<Skeleton></Skeleton>}>
            <Properties />
        </Suspense>
    </div>)
}