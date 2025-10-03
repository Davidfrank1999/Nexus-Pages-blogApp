import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BreadcrumbNav from "@/components/BreadcrumbNav"
import { Outlet } from "react-router-dom"

export default function DashboardLayout({ breadcrumb }) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="bg-gradient-to-br from-background via-secondary/20 to-accent/10 text-foreground min-h-screen flex flex-col">
        {/* Navbar */}
        <Navbar children={<SidebarTrigger />}/>

        {/* Breadcrumb */}
        {breadcrumb && (
          <div className="px-6 pt-6">
            <BreadcrumbNav
              current={breadcrumb.current}
              parent={breadcrumb.parent}
              parentLink={breadcrumb.parentLink}
            />
          </div>
        )}

        {/* Main Content */}
        <Outlet />

        {/* Footer */}
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  )
}
