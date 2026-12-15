"use client";

import { useState, useEffect, useCallback } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { Property } from "@/lib/dashboard/properties";

interface UsePropertiesOptions {
    initialPage?: number;
    initialPageSize?: number;
    debounceMs?: number;
}

interface PropertiesResponse {
    properties: Property[];
    totalCount: number;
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

    // Keep the debounce effect as-is
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, debounceMs);

        return () => clearTimeout(timer);
    }, [search, debounceMs]);

    const handleSearchChange = useCallback((value: string) => {
        setSearch(value);
        setPage(1);
    }, []);

    const handlePageSizeChange = useCallback((size: number) => {
        setPageSize(size);
        setPage(1);
    }, []);

    const trimmedSearch = debouncedSearch.trim();

    const { data, isLoading, error } = useQuery<PropertiesResponse>({
        queryKey: ["properties", { page, pageSize, search: trimmedSearch }],
        queryFn: async ({ signal }) => {
            const params = new URLSearchParams({
                page: String(page),
                pageSize: String(pageSize),
            });

            if (trimmedSearch) {
                params.set("search", trimmedSearch);
            }

            const res = await fetch(`/api/properties?${params.toString()}`, {
                signal,
            });

            if (!res.ok) {
                throw new Error(`Request failed with status ${res.status}`);
            }

            return res.json();
        },
        placeholderData: keepPreviousData,
    });

    return {
        properties: data?.properties ?? [],
        totalCount: data?.totalCount ?? 0,
        isLoading,
        error: error ? error.message || "Failed to load properties" : null,
        page,
        setPage,
        pageSize,
        setPageSize: handlePageSizeChange,
        search,
        setSearch: handleSearchChange,
    };
}
