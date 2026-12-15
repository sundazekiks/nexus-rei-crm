"use client";

import { useState, useEffect, useCallback } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { primary_contact } from "@/generated/prisma/browser";

interface ContactsResponse {
    data: primary_contact[];
    totalCount: number;
}

export function useContacts() {
    const [page, setPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(10);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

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

    const trimmedSearch = debouncedSearch.trim();

    const { data, isLoading, error } = useQuery<ContactsResponse>({
        queryKey: ["contacts", { page, pageSize, search: trimmedSearch }],
        queryFn: async ({ signal }) => {
            const params = new URLSearchParams({
                page: String(page),
                pageSize: String(pageSize),
            });

            if (trimmedSearch) {
                params.set("search", trimmedSearch);
            }

            const res = await fetch(`/api/contacts?${params.toString()}`, {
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
        contacts: data?.data ?? [],
        totalCount: data?.totalCount ?? 0,
        isLoading,
        error: error ? error.message || "Failed to load contacts" : null,
        page,
        setPage,
        pageSize,
        setPageSize: handlePageSizeChange,
        search,
        setSearch: handleSearchChange,
    };
}
