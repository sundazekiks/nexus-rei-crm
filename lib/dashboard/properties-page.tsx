"use client";

import { ChevronLeft, ChevronRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { useProperties } from "@/hooks/use-properties";
import type { Property } from "@/lib/dashboard/properties";
import { useLeadHelper } from "@/context/LeadHelperProvider";


const PAGE_SIZES = [10, 20, 50];

function ContactCell({ contact }: { contact: Property["primary_contact"] }) {
    if (!contact) {
        return <span className="text-muted-foreground">No contact</span>;
    }

    return (
        <div className="flex flex-col">
            <span className="font-medium">
                {contact.first_name} {contact.last_name}
            </span>
            <a
                href={`mailto:${contact.email}`}
                className="text-muted-foreground text-xs hover:underline"
            >
                {contact.email}
            </a>
            <a
                href={`tel:${contact.phone}`}
                className="text-muted-foreground text-xs hover:underline"
            >
                {contact.phone}
            </a>
        </div>
    );
}

function IdBadge({ label, id }: { label: string; id: number | null }) {
    return id === null ? (
        <Badge variant="outline" className="text-muted-foreground">
            None
        </Badge>
    ) : (
        <Badge variant="secondary">
            {label} {id}
        </Badge>
    );
}

function SkeletonRows({ count }: { count: number }) {
    return Array.from({ length: count }).map((_, i) => (
        <TableRow key={i}>
            <TableCell>
                <Skeleton className="h-4 w-6" />
            </TableCell>
            <TableCell>
                <Skeleton className="h-4 w-48" />
            </TableCell>
            <TableCell>
                <Skeleton className="h-5 w-14" />
            </TableCell>
            <TableCell>
                <Skeleton className="h-5 w-14" />
            </TableCell>
            <TableCell>
                <Skeleton className="h-4 w-36" />
            </TableCell>
        </TableRow>
    ));
}

export default function Properties() {
    const { toggleOpenLead, leadSetter } = useLeadHelper()
    const {
        properties,
        totalCount,
        isLoading,
        error,
        page,
        setPage,
        pageSize,
        setPageSize,
        search,
        setSearch,
    } = useProperties();

    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const from = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, totalCount);

    // First load shows skeletons; later loads keep the old rows dimmed
    const showSkeleton = isLoading && properties.length === 0;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Properties
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        Addresses in your organization, with their status,
                        campaign and primary contact.
                    </p>
                </div>

                <div className="relative w-full sm:w-72">
                    <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search address or contact"
                        aria-label="Search properties"
                        className="pl-8"
                    />
                </div>
            </div>

            {error ? (
                <div
                    role="alert"
                    className="border-destructive/50 text-destructive rounded-lg border p-4 text-sm"
                >
                    Couldn&apos;t load properties: {error}. Check that
                    /api/properties is running and try again.
                </div>
            ) : (
                <div
                    className={`rounded-lg border transition-opacity ${isLoading && !showSkeleton ? "opacity-60" : ""
                        }`}
                >
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-16">ID</TableHead>
                                <TableHead>Address</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Campaign</TableHead>
                                <TableHead>Primary contact</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {showSkeleton ? (
                                <SkeletonRows count={pageSize} />
                            ) : properties.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="text-muted-foreground h-24 text-center"
                                    >
                                        {search.trim()
                                            ? `No properties match “${search.trim()}”.`
                                            : "No properties yet."}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                properties.map((p) => (
                                    <TableRow key={p.pid} onClick={() => {
                                        leadSetter(p)
                                        toggleOpenLead();
                                    }}>
                                        <TableCell className="text-muted-foreground">
                                            {p.pid}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium">
                                                    {p.property_street_address}
                                                </span>
                                                <span className="text-muted-foreground text-xs">
                                                    {p.property_city},{" "}
                                                    {p.property_state}{" "}
                                                    {p.property_postcode}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <IdBadge
                                                label="Status"
                                                id={p.status_id}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            {p.campaign ? (
                                                <Badge variant="secondary">{p.campaign.campaign_name}</Badge>
                                            ) : (
                                                <Badge variant="outline" className="text-muted-foreground">None</Badge>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <ContactCell
                                                contact={p.primary_contact}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            )}

            {!error && (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-muted-foreground text-sm">
                        {totalCount === 0
                            ? "0 results"
                            : `Showing ${from}–${to} of ${totalCount}`}
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <span className="text-muted-foreground text-sm">
                                Rows
                            </span>
                            <Select
                                value={String(pageSize)}
                                onValueChange={(v) => {
                                    if (!v) return;
                                    setPageSize(Number.parseInt(v));
                                    setPage(1);
                                }}
                            >
                                <SelectTrigger
                                    size="sm"
                                    className="w-18"
                                    aria-label="Rows per page"
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {PAGE_SIZES.map((n) => (
                                        <SelectItem key={n} value={String(n)}>
                                            {n}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <span className="text-muted-foreground text-sm">
                            Page {page} of {totalPages}
                        </span>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={page <= 1}
                                onClick={() => setPage(page - 1)}
                            >
                                <ChevronLeft />
                                Previous
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={page >= totalPages}
                                onClick={() => setPage(page + 1)}
                            >
                                Next
                                <ChevronRight />
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}