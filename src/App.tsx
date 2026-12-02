import Board from '@/components/kanban/Board'
import ProjectsBoard from '@/components/kanban/ProjectsBoard'
import Sidebar from '@/components/sidebar/Sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useBoardStore } from '@/stores/useBoardStore'

export default function App() {
  const { selectedProject } = useBoardStore()

  return (
    <TooltipProvider>
      <SidebarProvider className="h-screen w-screen overflow-hidden">
        <Sidebar />
        <SidebarInset className="flex h-screen flex-1 flex-col overflow-hidden bg-background">
          {!selectedProject && <ProjectsBoard />}
          {selectedProject && <Board />}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
