import EmptyState from "@/components/custom/empty"
import { SidebarComponent } from "@/components/custom/home_view/sidebar"
import { Dashboard } from "@/components/custom/home_view/dashboard" 


const UsersPage = () => {
  return (
    <SidebarComponent>
      <Dashboard />
    </SidebarComponent>
  )
}

export default UsersPage