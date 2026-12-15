"use client";

import { useState, useEffect, useCallback } from "react";
import type { Property } from "@/lib/dashboard/properties";

interface UsePropertiesOptions {
    initialPage?: number;
    initialPageSize?: number;
    debounceMs?: number;
}

export function useProperties({
    initialPage = 1,
    initialPageSize = 10,
    debounceMs = 300,
}: UsePropertiesOptions = {}) {
    const [page, setPage] = useState(initialPage);
    const [pageSize, setPageSize] = useState(initialPageSize);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [data, setData] = useState<Property[]>([]);
    const [totalCount, setTotalCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // 1. Debounce search value without overwriting initialPage on mount
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, debounceMs);

        return () => clearTimeout(timer);
    }, [search, debounceMs]);

    // Reset to page 1 only when search or pageSize explicitly changes
    const handleSearchChange = useCallback((value: string) => {
        setSearch(value);
        setPage(1);
    }, []);

    const handlePageSizeChange = useCallback((size: number) => {
        setPageSize(size);
        setPage(1);
    }, []);

    // 2. Fetch data whenever page, pageSize, or debouncedSearch changes
    useEffect(() => {
        const controller = new AbortController();

        async function fetchProperties() {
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

                const res = await fetch(`/api/properties?${params.toString()}`, {
                    signal: controller.signal,
                });

                if (!res.ok) {
                    throw new Error(`Request failed with status ${res.status}`);
                }

                const json = await res.json();
                setData(json.properties ?? []);
                setTotalCount(json.totalCount ?? 0);
            } catch (err) {
                if (err instanceof Error && err.name !== "AbortError") {
                    setError(err.message || "Failed to load properties");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        fetchProperties();

        return () => controller.abort();
    }, [page, pageSize, debouncedSearch]);

    return {
        properties: data,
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
