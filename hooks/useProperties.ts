"use client";

import { useState, useEffect } from "react";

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

    const [data, setData] = useState<unknown[]>([]); // Replace `any` with your Property type
    const [totalCount, setTotalCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // 1. Debounce search input & reset to page 1 when search changes
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, debounceMs);

        return () => clearTimeout(timer);
    }, [search, debounceMs]);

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

                // Only attach `search` if it has a non-empty value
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
                setData(json.props ?? []);
                setTotalCount(json.count ?? 0);
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
            } catch (err: any) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Failed to load properties");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        fetchProperties();

        // Cancel in-flight request if params change before it finishes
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
        setPageSize,
        search,
        setSearch,
    };
}
