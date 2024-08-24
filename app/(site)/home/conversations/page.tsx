import clsx from "clsx";
import useConversation from "@/app/(site)/hooks/useConversation";
import EmptyState from "@/components/custom/empty";
import AsideComponent from "@/components/custom/aside";
import getConversations from "@/app/api/actions/getConversations";

export async function Chats() {
  const conversations = await getConversations();
  return (
    <section className=" p-2 md:p-5  max-md:rounded-sm border border-neutral-200 dark:border-neutral-700 bg-background flex  gap-2 flex-1 w-full h-full">
      <AsideComponent initialConversations={conversations} />
      <section className="h-full flex-1 border rounded-lg bg-card lg:flex hidden justify-center items-center">
        <EmptyState />
      </section>
    </section>
  );
}

export default Chats;
