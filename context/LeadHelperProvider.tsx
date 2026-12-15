"use client"
import { PropertyWithContact } from "@/lib/custom/types"
import { useState, createContext, useContext, type ReactNode } from "react"

interface ILeadHelperContextValue {
    open: boolean
    toggleOpen: () => void
    lead: PropertyWithContact | null
    leadSetter: (lead: PropertyWithContact) => void
    openLead: boolean
    toggleOpenLead: () => void
}

const LeadHelperContext = createContext<ILeadHelperContextValue | null>(null);


export function LeadHelperProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const [lead, setLead] = useState<PropertyWithContact | null>(null)
    const [openLead, setOpenLead] = useState(false);
    return (
        <LeadHelperContext.Provider value={{
            open, toggleOpen: () => setOpen((prev) => !prev),
            lead, leadSetter: (lead: PropertyWithContact) => setLead(lead),
            openLead, toggleOpenLead: () => setOpenLead((prev) => !prev)
        }}>
            {children}
        </LeadHelperContext.Provider>
    )
}

export function useLeadHelper() {
    const ctx = useContext(LeadHelperContext);
    if (!ctx) {
        throw new Error("useLeadSelection must be used inside a LeadSelectionProvider");
    }
    return ctx
}