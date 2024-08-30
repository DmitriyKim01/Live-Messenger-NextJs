import EmptyState from "@/components/custom/empty";
import AsideComponent from "@/app/(site)/home/conversations/components/aside";
import getConversations from "@/app/api/actions/getConversations";
import { BodyCustom } from "@/app/(site)/home/components/body";
import getUsers from "@/app/api/actions/getUsers";

export async function Chats() {
  const conversations = await getConversations();
  const users = await getUsers();
  return (
    <BodyCustom>
       <AsideComponent users={users} list={conversations} type="conversations" />
      <section className="h-full flex-1 border rounded-lg bg-card lg:flex hidden justify-center items-center">
        <EmptyState />
      </section>
    </BodyCustom>
  );
}

export default Chats;
