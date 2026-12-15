"use client";

import { ChevronLeft, ChevronRight, Search } from "lucide-react";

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

import { useContacts } from "@/hooks/use-contacts";

const PAGE_SIZES = [10, 20, 50];

function SkeletonRows({ count }: { count: number }) {
    return Array.from({ length: count }).map((_, i) => (
        <TableRow key={i}>
            <TableCell>
                <Skeleton className="h-4 w-6" />
            </TableCell>
            <TableCell>
                <Skeleton className="h-4 w-36" />
            </TableCell>
            <TableCell>
                <Skeleton className="h-4 w-48" />
            </TableCell>
            <TableCell>
                <Skeleton className="h-4 w-28" />
            </TableCell>
        </TableRow>
    ));
}

export default function Contacts() {
    const {
        contacts,
        totalCount,
        isLoading,
        error,
        page,
        setPage,
        pageSize,
        setPageSize,
        search,
        setSearch,
    } = useContacts();

    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const from = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, totalCount);

    // First load shows skeletons; later loads keep the old rows dimmed
    const showSkeleton = isLoading && contacts.length === 0;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Contacts
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        People in your organization and how to reach them.
                    </p>
                </div>

                <div className="relative w-full sm:w-72">
                    <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search name, email or phone"
                        aria-label="Search contacts"
                        className="pl-8"
                    />
                </div>
            </div>

            {error ? (
                <div
                    role="alert"
                    className="border-destructive/50 text-destructive rounded-lg border p-4 text-sm"
                >
                    Couldn&apos;t load contacts: {error}. Check that
                    /api/contacts is running and try again.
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
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Phone</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {showSkeleton ? (
                                <SkeletonRows count={pageSize} />
                            ) : contacts.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={4}
                                        className="text-muted-foreground h-24 text-center"
                                    >
                                        {search.trim()
                                            ? `No contacts match “${search.trim()}”.`
                                            : "No contacts yet."}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                contacts.map((c) => (
                                    <TableRow key={c.pcid}>
                                        <TableCell className="text-muted-foreground">
                                            {c.pcid}
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            {c.first_name} {c.last_name}
                                        </TableCell>
                                        <TableCell>
                                            {c.email ? (
                                                <a
                                                    href={`mailto:${c.email}`}
                                                    className="hover:underline"
                                                >
                                                    {c.email}
                                                </a>
                                            ) : (
                                                <span className="text-muted-foreground">
                                                    —
                                                </span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {c.phone ? (
                                                <a
                                                    href={`tel:${c.phone}`}
                                                    className="hover:underline"
                                                >
                                                    {c.phone}
                                                </a>
                                            ) : (
                                                <span className="text-muted-foreground">
                                                    —
                                                </span>
                                            )}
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
                                    if (v) setPageSize(Number(v));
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