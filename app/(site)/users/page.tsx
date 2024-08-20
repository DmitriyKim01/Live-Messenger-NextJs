import EmptyState from "@/components/custom/home_view/empty"
import { SidebarComponent } from "@/components/custom/home_view/sidebar"
import { ChatViewComponent } from "@/components/custom/home_view/chat_view" 




const UsersPage = () => {
  return (
    <SidebarComponent>
      <ChatViewComponent />
    </SidebarComponent>
  )
}

export default UsersPage