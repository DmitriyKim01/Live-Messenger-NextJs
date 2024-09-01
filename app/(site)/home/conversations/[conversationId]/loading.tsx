import getConversation from "@/app/api/actions/getConversationById";
import AsideComponent from "@/app/(site)/home/conversations/components/aside";
import getMessages from "@/app/api/actions/getMessages";
import EmptyState from "@/components/custom/empty";
import getConversations from "@/app/api/actions/getConversations";
import { BodyCustom } from "@/app/(site)/home/components/body";
import ClientSideComponent from "./components/body_drawer";
import { Skeleton } from "@/components/ui/skeleton";

interface IParams {
  conversationId: string;
}

const ConversationId = async ({ params }: { params: IParams }) => {
  return (
    <BodyCustom>
      <AsideComponent list={[]} type="conversations" />
      <section className="flex  w-full">
        <div className="flex flex-1">
          <div
            className="h-full
                  flex-1 
                  border 
                  rounded-lg
                  bg-card 
                  flex  
                  items-center 
                  flex-col 
                  p-2
                  "
          >
            <Skeleton
              className="
                          w-full
                          h-16
                          flex
                          bg-accent
                          sm:px-4
                          py-3
                          px-4
                          lg:px-4
                          justify-between
                          items-center
                          shadow-sm
                          rounded-lg
                          border
                        "
            />
            <Skeleton
              className="overflow-y-auto flex-1  w-full m-2"
            />

            <Skeleton
              className="flex gap-3 p-4 w-full h-16"
            />
          </div>
        </div>
        
      </section>
      <section className="h-full p-4  lg:w-[450px] w-full  rounded-lg  bg-card border left-0 xl:flex xl:flex-col hidden gap-2">
      <Skeleton className="h-52 w-[300px]" />
      <Skeleton className="h-20 w-[300px]" />
      <Skeleton className="h-20 w-[300px]" />
      <Skeleton className="h-12 w-[300px]" />
      </section>
    </BodyCustom>
  );
};

export default ConversationId;
