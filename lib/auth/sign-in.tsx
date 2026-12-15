"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { signIn } from "@/lib/auth_client";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SignInFormProps = {
    /** Where to send the user after a successful sign-in */
    callbackURL: string;
};

export function SignInForm({ callbackURL }: SignInFormProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(true);
    const [isPending, setIsPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);

        await signIn.email(
            { email, password, callbackURL, rememberMe },
            {
                onRequest: () => setIsPending(true),
                onSuccess: () => {
                    // Better Auth redirects to callbackURL on success.
                    // Keep the button disabled until the navigation happens.
                },
                onError: (ctx) => {
                    setIsPending(false);
                    setError(ctx.error.message || "Couldn't sign you in.");
                },
            },
        );
    }

    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle className="text-xl">Sign in</CardTitle>
                <CardDescription>
                    Enter your email and password to continue.
                </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
                <CardContent className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isPending}
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isPending}
                            required
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="remember"
                            checked={rememberMe}
                            onCheckedChange={(checked) =>
                                setRememberMe(checked === true)
                            }
                            disabled={isPending}
                        />
                        <Label htmlFor="remember" className="font-normal">
                            Remember me
                        </Label>
                    </div>

                    {error && (
                        <p role="alert" className="text-destructive text-sm">
                            {error}
                        </p>
                    )}
                </CardContent>

                <CardFooter className="mt-6">
                    <Button type="submit" className="w-full" disabled={isPending}>
                        {isPending && <Loader2 className="animate-spin" />}
                        {isPending ? "Signing in" : "Sign in"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}