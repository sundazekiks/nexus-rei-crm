"use client";

import { usePathname } from "next/navigation";

const ROUTE_TITLES: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/properties": "Properties",
    "/dashboard/campaigns": "Campaigns",
    "/dashboard/contacts": "Contacts",
    "/dashboard/settings": "Settings",
};

export function DashboardHeaderTitle() {
    const pathname = usePathname();

    // 1. Check for an exact match first
    if (ROUTE_TITLES[pathname]) {
        return <h1 className="text-sm font-medium">{ROUTE_TITLES[pathname]}</h1>;
    }

    // 2. Fallback for nested/dynamic routes (e.g. "/dashboard/properties/123" -> "Properties")
    const segments = pathname.split("/").filter(Boolean);
    // Grab the segment right after "dashboard", or fall back to the last segment
    const targetSegment = segments[1] ?? segments[0] ?? "Dashboard";

    const formattedTitle = targetSegment
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

    return <h1 className="text-sm font-medium">{formattedTitle}</h1>;
}
