"use client";

import { Mail, Phone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useLeadHelper } from "@/context/LeadHelperProvider";
import { AddCampaign } from "./AddCampaign";
import { useState } from "react";

function Row({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium">{children}</dd>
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

export function ViewLeadDialog() {
    const { lead, openLead, toggleOpenLead } = useLeadHelper();
    const [refreshKey, setRefreshKey] = useState(0);
    // Nothing to show until a lead has been selected
    if (!lead) return null;

    const contact = lead.primary_contact;
    const initials = contact
        ? `${contact.first_name[0] ?? ""}${(contact.last_name)?.charAt(0) ?? ""}`.toUpperCase()
        : "";

    return (
        <Dialog
            open={openLead}
            onOpenChange={(next) => {
                if (next !== openLead) {
                    toggleOpenLead();
                }
                if (!next) {
                    setRefreshKey((k) => k + 1); // triggers a re-render on close
                }
            }}
        >
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{lead.property_street_address}</DialogTitle>
                    <DialogDescription>
                        {lead.property_city}, {lead.property_state}{" "}
                        {lead.property_postcode}
                    </DialogDescription>
                </DialogHeader>

                <section className="flex flex-col gap-1">
                    <h3 className="text-sm font-medium">Property</h3>
                    <dl className="divide-y">
                        <Row label="ID">{lead.pid}</Row>
                        <Row label="Status">
                            <IdBadge label="Status" id={lead.status_id} />
                        </Row>
                        <Row label="Campaign">
                            <IdBadge label="Campaign" id={lead.campaign_id} />
                            <AddCampaign leadId={lead.pid} />
                        </Row>
                    </dl>
                </section>

                <section className="flex flex-col gap-3">
                    <h3 className="text-sm font-medium">Primary contact</h3>

                    {contact ? (
                        <div className="flex items-start gap-3">
                            <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-medium">
                                {initials}
                            </div>
                            <div className="flex min-w-0 flex-col gap-1.5">
                                <span className="font-medium">
                                    {contact.first_name} {contact.last_name}
                                </span>
                                <a
                                    href={`mailto:${contact.email}`}
                                    className="text-muted-foreground flex items-center gap-2 text-sm hover:underline"
                                >
                                    <Mail className="size-4 shrink-0" />
                                    <span className="truncate">
                                        {contact.email}
                                    </span>
                                </a>
                                <a
                                    href={`tel:${contact.phone}`}
                                    className="text-muted-foreground flex items-center gap-2 text-sm hover:underline"
                                >
                                    <Phone className="size-4 shrink-0" />
                                    {contact.phone}
                                </a>
                            </div>
                        </div>
                    ) : (
                        <p className="text-muted-foreground text-sm">
                            No primary contact assigned.
                        </p>
                    )}
                </section>

                <DialogFooter>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => toggleOpenLead()}
                    >
                        Close
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}