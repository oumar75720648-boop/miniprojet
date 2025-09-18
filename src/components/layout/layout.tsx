import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar" 
import { AppSidebar } from "@/components/app-sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className=" w-full flex flex-col gap-2">
        <div className="flex items-center justify-between bg-white px-2 py-2 border border-t-2 shadow">
          <SidebarTrigger className="bg-[#73de76]" />
          <div className="bg-[#73de76] px-2 py-4 rounded-xl">
            <span className="text-[#166719] font-bold">SygiDop</span>
          </div>
        </div>
        <div>
          {children}
        </div>
        
      </main>
    </SidebarProvider>
  )
}