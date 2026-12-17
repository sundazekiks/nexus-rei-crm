"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { campaign } from "@/generated/prisma/client";

export type Campaign = {
    id: number;
    name: string;
};

type AddCampaignProps = {
    /** Called with the chosen campaign id when the form is submitted. */
    onAdd?: (campaignId: number) => Promise<void> | void;
    /** Campaign id already assigned, used as the initial selection. */
    defaultCampaignId?: number | null;
    // Assign it to lead
    leadId: number
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function AddCampaign({ onAdd, defaultCampaignId, leadId }: AddCampaignProps) {
    const [campaigns, setCampaigns] = useState<campaign[]>([]);
    const [selected, setSelected] = useState<string | null>(
        defaultCampaignId != null ? String(defaultCampaignId) : null,
    );
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch once on mount. Depending on `campaigns` here would re-run the
    // effect every time it sets state, causing an endless request loop.
    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            try {
                const res = await fetch("/api/campaigns", {
                    signal: controller.signal,
                });
                if (!res.ok) {
                    setCampaigns([]);
                    setError("Couldn't load campaigns.");
                    return;
                }
                const results = await res.json();
                setCampaigns(results.campaigns ?? []);
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    setCampaigns([]);
                    setError("Couldn't load campaigns.");
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        load();
        return () => controller.abort();
    }, []);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!selected) return;
        console.log(selected)
        setSaving(true);
        setError(null);
        try {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const res = await fetch("/api/properties", {
                method: "put",
                body: JSON.stringify({ selected, leadId })
            })
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Couldn't add the campaign. Try again.",
            );
        } finally {
            setSaving(false);
        }
    }

    const empty = !loading && campaigns.length === 0;

    // Lets the trigger show the campaign name instead of its raw id
    const items = campaigns.map((c) => ({
        value: String(c.cid),
        label: c.campaign_name,
    }));

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="campaign">Campaign</Label>
                <Select
                    items={items}
                    value={selected}
                    onValueChange={setSelected}
                    disabled={loading || empty || saving}
                >
                    <SelectTrigger id="campaign" className="w-full">
                        <SelectValue
                            placeholder={
                                loading
                                    ? "Loading campaigns…"
                                    : empty
                                        ? "No campaigns available"
                                        : "Select a campaign"
                            }
                        />
                    </SelectTrigger>
                    <SelectContent>
                        {campaigns.map((c) => (<SelectItem key={c.cid} value={String(c.cid)}>
                            {c.campaign_name}
                        </SelectItem>

                        ))}
                    </SelectContent>
                </Select>
            </div>

            {error && (
                <p role="alert" className="text-destructive text-sm">
                    {error}
                </p>
            )}

            <div className="flex justify-end">
                <Button type="submit" disabled={!selected || saving}>
                    {saving ? "Adding…" : "Add to campaign"}
                </Button>
            </div>
        </form>
    );
}