import getCurrentUser from "@/app/api/actions/getCurrentUser";
import { NextResponse } from "next/server";
import prisma from "@/prisma/prismadb";
import { pusherServer } from "@/lib/pusher";

interface IParams {
  conversationId: string;
}

export async function POST(
  request: Request,
  { params }: { params: IParams }
) {
    try {
        const currentUser = await getCurrentUser();
        const { conversationId } = params;
      
        if (!currentUser?.id || !currentUser?.email) {
          return new NextResponse("Unauthorized", { status: 401 });
        }
      
        const conversation = await prisma.conversation.findUnique({
          where: {
            id: conversationId,
          },
          include: {
            messages: {
              include: {
                seen: true,
              },
            },
            users: true,
          },
        });
      
        if (!conversation) {
          return new NextResponse("Invalid ID", { status: 400 });
        }
      
        const lastMessage = conversation.messages[conversation.messages.length - 1];
      
        if (!lastMessage) {
          return NextResponse.json(conversation);
        }
      
        const updatedMessage = await prisma.message.update({
          where: {
            id: lastMessage.id,
          },
         include: {
              seen: true,
              sender: true
         },
         data: {
          seen: {
              connect: {
                  id: currentUser.id
              }
          }
         }
        });

        await pusherServer.trigger(currentUser.email, 'conversation:update', {
          id: conversationId,
          messages: [updatedMessage]
        });

        if (lastMessage.seenIds.indexOf(currentUser.id) !== -1) {
          return NextResponse.json(conversation);
        }

        await pusherServer.trigger(conversationId!, 'message:update', updatedMessage );
      
        return NextResponse.json(updatedMessage);
    } catch (error) {
        console.log("Error getting conversation by id", error);
        return NextResponse.json({ error: "Internal Server Error!" }, { status: 500 });
    }
}

