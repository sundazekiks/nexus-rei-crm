import { AppSidebar } from "@/components/AppSidebar";
import { DashboardHeaderTitle } from "@/components/dashboard-header-title";
import { AddLeadBtn } from "@/components/lead/AddLead";
import { AddLeadDialog } from "@/components/lead/AddLeadForm";
import { ViewLeadDialog } from "@/components/lead/ViewLeadDialog";
import { Separator } from "@/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { LeadHelperProvider } from "@/context/LeadHelperProvider";
import { QueryProvider } from "@/lib/tanstack/queryProvider";

export default function Layout({ children }: LayoutProps<"/dashboard">) {
    return (

        <LeadHelperProvider>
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
                        <div className="ml-auto">
                            <AddLeadBtn />
                        </div>
                    </header>
                    <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
                        <QueryProvider>
                            {children}
                        </QueryProvider>
                    </main>
                    <AddLeadDialog />
                    <ViewLeadDialog />
                </SidebarInset>
            </SidebarProvider>
        </LeadHelperProvider>
    );
}
