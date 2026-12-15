import { AppSidebar } from "@/components/AppSidebar";
import { DashboardHeaderTitle } from "@/components/dashboard-header-title";
import { Separator } from "@/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { QueryProvider } from "@/lib/tanstack/queryProvider";

export default function Layout({ children }: LayoutProps<"/dashboard">) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator
                        orientation="vertical"
                        className="mr-2 data-[orientation=vertical]:h-4"
                    />
                    <DashboardHeaderTitle />
                </header>
                <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
                    <QueryProvider>
                        {children}
                    </QueryProvider>
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}
