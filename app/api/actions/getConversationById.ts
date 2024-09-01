import prisma from "@/prisma/prismadb";
import getCurrentUser from "./getCurrentUser";

export default async function getConversastionById(conversationId: string) {
    try {
        const currentUser = await getCurrentUser();

        if (!currentUser?.email){
            return null;
        }

        const conversation = await prisma.conversation.findUnique({
            where: {
                id: conversationId
            },
            include:{
                users: true
            }
        });
        return conversation;
    } catch (error: any) {
        console.log("Error getting conversation by id", error);
        return null;
    }
}
