import { Skeleton } from "@/components/ui/skeleton"
import Contacts from "@/lib/dashboard/contacts-page"
import { Suspense } from "react"

export default async function Page() {

    return (<div>
        <Suspense fallback={<Skeleton></Skeleton>}>
            <Contacts />
        </Suspense>
    </div>)
}