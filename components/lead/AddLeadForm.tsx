"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLeadHelper } from "@/context/LeadHelperProvider";

// Change this to wherever your create endpoint lives
const SUBMIT_URL = process.env.NEXT_PUBLIC_LEAD_SUBMIT_URL || "/api/connect-api";

type FieldProps = React.ComponentProps<typeof Input> & {
    label: string;
    name: string;
};

function Field({ label, name, className, ...props }: FieldProps) {
    return (
        <div className={`flex flex-col gap-2 ${className ?? ""}`}>
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} name={name} required {...props} />
        </div>
    );
}

export function AddLeadDialog() {
    const { open, toggleOpen } = useLeadHelper();
    const [isPending, setIsPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function handleOpenChange(next: boolean) {
        if (isPending) return; // don't close mid-request
        if (next !== open) toggleOpen();
        if (!next) setError(null);
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;

        setError(null);
        setIsPending(true);

        try {
            const body = Object.fromEntries(new FormData(form));

            const res = await fetch(SUBMIT_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (!res.ok) {
                const json = await res.json().catch(() => null);
                throw new Error(
                    json?.message ?? `Request failed with status ${res.status}`,
                );
            }

            form.reset();
            toggleOpen();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Couldn't save the lead.",
            );
        } finally {
            setIsPending(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Add lead</DialogTitle>
                    <DialogDescription>
                        Enter the property and the primary contact for this
                        lead.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <fieldset
                        disabled={isPending}
                        className="flex flex-col gap-4"
                    >
                        <legend className="mb-1 text-sm font-medium">
                            Property
                        </legend>

                        <Field
                            label="Street address"
                            name="property_street_address"
                            autoComplete="street-address"
                            placeholder="101 Katipunan Ave"
                        />

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field
                                label="City"
                                name="property_city"
                                autoComplete="address-level2"
                                placeholder="Quezon City"
                            />
                            <Field
                                label="State / Province"
                                name="property_state"
                                autoComplete="address-level1"
                                placeholder="Metro Manila"
                            />
                        </div>

                        <Field
                            label="Postcode"
                            name="property_postcode"
                            autoComplete="postal-code"
                            inputMode="numeric"
                            placeholder="1108"
                            className="sm:w-1/2"
                        />
                    </fieldset>

                    <fieldset
                        disabled={isPending}
                        className="flex flex-col gap-4"
                    >
                        <legend className="mb-1 text-sm font-medium">
                            Primary contact
                        </legend>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field
                                label="First name"
                                name="first_name"
                                autoComplete="given-name"
                                placeholder="Camila"
                            />
                            <Field
                                label="Last name"
                                name="last_name"
                                autoComplete="family-name"
                                placeholder="Torres"
                            />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field
                                label="Phone"
                                name="phone"
                                type="tel"
                                autoComplete="tel"
                                placeholder="0917-555-0108"
                            />
                            <Field
                                label="Email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="camila@example.com"
                            />
                        </div>
                    </fieldset>

                    {error && (
                        <p role="alert" className="text-destructive text-sm">
                            {error}
                        </p>
                    )}

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleOpenChange(false)}
                            disabled={isPending}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending}>
                            {isPending && <Loader2 className="animate-spin" />}
                            {isPending ? "Saving" : "Save lead"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}