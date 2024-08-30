
import { Skeleton } from "@/components/ui/skeleton";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar";

const SkeletonConversationBox = () => {
  return (
    <div className="flex h-full">
      <div
        className={
          ` flex-1
          relative
          flex
          items-center
          space-x-3
          border
          p-3
          rounded-lg
          transition
          cursor-pointer
          text-ellipsis 
          overflow-hidden
          truncate
        `
        }
      >
        <Skeleton  className=" h-9 w-9 flex-shrink-0 rounded-full">
       
        </Skeleton>
        <div className="min-w-0 flex-1">
          <div className="focus:outline-none flex flex-col justify-center truncate">
            <div className="flex justify-between items-center mb-1">
              <Skeleton className="h-4 w-[150px]" />
            </div>
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkeletonConversationBox