import type { ComponentType } from 'react'
import { Box, CircleUser, Users } from 'lucide-react'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import AgentIcon from './AgentIcon'

export type NavItemId = 'overview' | 'your-work' | 'team' | 'agent'

interface NavItem {
  id: NavItemId
  label: string
  icon: ComponentType<{ className?: string; size?: number }>
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: Box },
  { id: 'your-work', label: 'Your Work', icon: CircleUser },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'agent', label: 'Agent', icon: AgentIcon },
]

interface NavButtonsProps {
  activeItem: NavItemId
  onSelect: (id: NavItemId) => void
}

export default function NavButtons({ activeItem, onSelect }: NavButtonsProps) {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu className="gap-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeItem === id

            return (
              <SidebarMenuItem key={id}>
                <SidebarMenuButton
                  isActive={isActive}
                  tooltip={label}
                  onClick={() => onSelect(id)}
                  className="h-9 rounded-lg px-2.5 text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground"
                >
                  <Icon className="size-4 shrink-0" />
                  <span>{label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
