import { Skeleton } from "@/components/ui/skeleton"
import Properties from "@/lib/dashboard/properties-page"
import { Suspense } from "react"

export default function Page() {
    return (<div>
        <Suspense fallback={<Skeleton></Skeleton>}>
            <Properties />
        </Suspense>
    </div>)
}