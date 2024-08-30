import { useSession } from "next-auth/react";
import { useMemo } from "react";
import { FullConversationType } from "@/lib/types";
import type { Conversation, User } from "@prisma/client";

const useOtherUser = (conversation: FullConversationType | Conversation & {users: User[]}) => {
    const { data: session } = useSession();
    const otherUser = useMemo(() => {
        const currentUserEmail = session?.user?.email;

        return conversation.users.filter((user) => user.email !== currentUserEmail);
    }, [session?.user?.email, conversation.users]);

    return otherUser[0];
}

export default useOtherUser;