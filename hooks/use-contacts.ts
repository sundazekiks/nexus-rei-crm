"use client";

import { primary_contact } from "@/generated/prisma/browser";
import { useState, useEffect, useCallback } from "react";

export function useContacts() {
    const [page, setPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(10);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [data, setData] = useState<primary_contact[]>([]);
    const [totalCount, setTotalCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300);
        return () => clearTimeout(timer);
    }, [search]);

    const handleSearchChange = useCallback((value: string) => {
        setSearch(value);
        setPage(1);
    }, []);

    const handlePageSizeChange = useCallback((size: number) => {
        setPageSize(size);
        setPage(1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchContacts() {
            setIsLoading(true);
            setError(null);

            try {
                const params = new URLSearchParams({
                    page: String(page),
                    pageSize: String(pageSize),
                });

                if (debouncedSearch.trim()) {
                    params.set("search", debouncedSearch.trim());
                }

                const res = await fetch(`/api/contacts?${params.toString()}`, {
                    signal: controller.signal,
                });

                if (!res.ok) {
                    throw new Error(`Request failed with status ${res.status}`);
                }

                const json = await res.json();
                setData(json.data ?? []);
                setTotalCount(json.totalCount ?? 0);
            } catch (err) {
                if (err instanceof Error && err.name !== "AbortError") {
                    setError(err.message || "Failed to load contacts");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        fetchContacts();

        return () => controller.abort();
    }, [page, pageSize, debouncedSearch]);

    return {
        contacts: data,
        totalCount,
        isLoading,
        error,
        page,
        setPage,
        pageSize,
        setPageSize: handlePageSizeChange,
        search,
        setSearch: handleSearchChange,
    };
}