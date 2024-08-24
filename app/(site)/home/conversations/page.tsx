import useConversation from "@/app/(site)/hooks/useConversation";
import EmptyState from "@/components/custom/empty";
import AsideComponent from "@/components/custom/aside";
import getConversations from "@/app/api/actions/getConversations";
import { BodyCustom } from "@/components/custom/body";

export async function Chats() {
  const conversations = await getConversations();
  return (
    <BodyCustom>
       <AsideComponent initialConversations={conversations} />
      <section className="h-full flex-1 border rounded-lg bg-card lg:flex hidden justify-center items-center">
        <EmptyState />
      </section>
    </BodyCustom>
  );
}

export default Chats;
