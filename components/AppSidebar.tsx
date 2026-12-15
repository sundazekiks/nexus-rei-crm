"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    BarChart3,
    LayoutDashboard,
    LogOut,
    Settings,
    Users,
    type LucideIcon,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";
import { useSession, signOut } from "@/lib/auth_client";
import { Skeleton } from "./ui/skeleton";

type NavItem = { title: string; href: string; icon: LucideIcon };

const main: NavItem[] = [
    { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { title: "Contacts", href: "/dashboard/contacts", icon: Users },
    { title: "Leads", href: "/dashboard/leads", icon: BarChart3 },
];

const account: NavItem[] = [
    { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
    const pathname = usePathname();

    const isActive = (href: string) =>
        href === "/dashboard" ? pathname === href : pathname.startsWith(href);

    return (
        <SidebarGroup>
            <SidebarGroupLabel>{label}</SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                                render={<Link href={item.href} />}
                                isActive={isActive(item.href)}
                                tooltip={item.title}
                            >
                                <item.icon />
                                <span>{item.title}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
}

export function AppSidebar() {
    const router = useRouter();
    const { data, isPending } = useSession();
    const [isSigningOut, setIsSigningOut] = useState(false);

    const userName = data?.user?.name || "User";
    const userEmail = data?.user?.email || "";
    const initials = userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    async function handleSignOut() {
        setIsSigningOut(true);
        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/"); // Change to "/login" if your login page is at /login
                    router.refresh();
                },
                onError: () => {
                    setIsSigningOut(false);
                },
            },
        });
    }

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
                            <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
                                <LayoutDashboard className="size-4" />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-semibold">
                                    {isPending ? (
                                        <Skeleton className="h-4 w-24" />
                                    ) : (
                                        `Welcome back! ${userName}`
                                    )}
                                </span>
                                <span className="text-muted-foreground truncate text-xs">
                                    Free plan
                                </span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavGroup label="Workspace" items={main} />
                <NavGroup label="Account" items={account} />
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    {/* User Info Row */}
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" className="pointer-events-none">
                            <div className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-medium">
                                {isPending ? <Skeleton className="size-8 rounded-lg" /> : initials}
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                {isPending ? (
                                    <>
                                        <Skeleton className="mb-1 h-4 w-24" />
                                        <Skeleton className="h-3 w-32" />
                                    </>
                                ) : (
                                    <>
                                        <span className="truncate font-medium">{userName}</span>
                                        <span className="text-muted-foreground truncate text-xs">
                                            {userEmail}
                                        </span>
                                    </>
                                )}
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                    {/* Sign Out Button */}
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            onClick={handleSignOut}
                            disabled={isSigningOut}
                            tooltip="Sign out"
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                        >
                            <LogOut className="size-4" />
                            <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}
