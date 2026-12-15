"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLeadHelper } from "@/context/LeadHelperProvider";

export function AddLeadBtn() {
    const { open, toggleOpen } = useLeadHelper();

    return (
        <Button
            type="button"
            size="sm"
            onClick={() => toggleOpen()}
            aria-expanded={open}
            aria-label="Add lead"
        >
            <Plus />
            {/* Icon-only on small screens to keep the topbar compact */}
            <span className="max-sm:sr-only">Add Lead</span>
        </Button>
    );
}