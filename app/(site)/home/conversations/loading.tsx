import EmptyState from "@/components/custom/empty";
import AsideComponent from "@/app/(site)/home/conversations/components/aside";
import getConversations from "@/app/api/actions/getConversations";
import { BodyCustom } from "@/app/(site)/home/components/body";
import getUsers from "@/app/api/actions/getUsers";
import { Skeleton } from "@/components/ui/skeleton";

export async function Chats() {

  return (
    <BodyCustom>
       <AsideComponent  list={[]} type="conversations" />
       <section className="lg:flex hidden w-full">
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
      <section className="h-full p-4  lg:w-[450px] w-full  rounded-lg  bg-card border left-0 xl:flex hidden xl:flex-col gap-2">
      <Skeleton className="h-52 w-[300px]" />
      <Skeleton className="h-20 w-[300px]" />
      <Skeleton className="h-20 w-[300px]" />
      <Skeleton className="h-12 w-[300px]" />
      </section>
    </BodyCustom>
  );
}

export default Chats;
