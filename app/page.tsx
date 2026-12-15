import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { SignInForm } from "@/lib/auth/sign-in"

const DEFAULT_REDIRECT = "/dashboard";

/**
 * Only allow same-site relative paths so ?callbackUrl=https://evil.com
 * can't be used as an open redirect after sign-in.
 */
function safeCallbackUrl(value: string | undefined) {
  if (!value) return DEFAULT_REDIRECT;
  if (!value.startsWith("/") || value.startsWith("//")) return DEFAULT_REDIRECT;
  if (value.includes("\\")) return DEFAULT_REDIRECT;
  return value;
}

type SearchParams = PageProps<"/">["searchParams"];

// Reads searchParams, so it must render inside <Suspense>
async function SignInContent({ searchParams }: { searchParams: SearchParams }) {
  const { callbackUrl } = await searchParams;
  const raw = Array.isArray(callbackUrl) ? callbackUrl[0] : callbackUrl;

  return <SignInForm callbackURL={safeCallbackUrl(raw)} />;
}

// Not async: pass the promise down instead of awaiting it here
export default function Page({ searchParams }: PageProps<"/">) {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 p-4 font-sans dark:bg-black">
      <Suspense
        fallback={<Skeleton className="h-104 w-full max-w-sm rounded-xl" />}
      >
        <SignInContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}