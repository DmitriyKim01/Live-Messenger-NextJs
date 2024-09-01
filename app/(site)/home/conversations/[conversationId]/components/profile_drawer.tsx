"use client";

import useOtherUser from "@/app/(site)/hooks/useOtherUser";
import type { Conversation, User } from "@prisma/client";
import { format } from "date-fns";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import clsx from "clsx";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar";
import { HiChevronLeft } from "react-icons/hi2";
import { IoTrash } from "react-icons/io5";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useRouter } from "next/navigation";
import useConversation from "@/app/(site)/hooks/useConversation";
import axios from "axios";
import { toast } from "@/components/ui/use-toast";

interface ProfileDrawerProps {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  onClose: () => void;
  data: Conversation & {
    users: User[];
  };
}

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({
  isOpen,
  setOpen,
  onClose,
  data,
}) => {
  const otherUser = useOtherUser(data);
  const [isDelete, setIsDelete] = useState(false);
  const router = useRouter();
  const { conversationId } = useConversation();
  const [isLoading, setIsLoading]= useState(false);

  const onDelete = useCallback(() => {
    setIsLoading(true);
    axios.delete(`/api/conversations/${conversationId}`)
    .then(() => {
      onClose();
      router.push("/home/conversations");
      router.refresh();
    })
    .catch((error) => {
      console.log(error);
      toast({
        title: "Something went wrong",
        description: "Error while deleting chat!",
        duration: 5000,
        variant: "destructive",
      })
    })
    .finally(() => {
      setIsLoading(false);
    })
  }, [conversationId, router, onClose]);

  const joinedDate = useMemo(() => {
    return format(new Date(otherUser.createdAt), "PP");
  }, [otherUser.createdAt]);

  const title = useMemo(() => {
    return data.name || otherUser.name;
  }, [data.name, otherUser.name]);

  const statusTest = useMemo(() => {
    if (data.isGroup) {
      return `${data.users.length} members`;
    }

    return "Active";
  }, [data]);

  return (
    <>

<Dialog open={isDelete} onOpenChange={setIsDelete}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Delete Chat</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this chat?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={onDelete} className="bg-destructive">Delete Chat</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

      <aside className=" xl:w-80 xl:flex p-2 gap-2  flex-col hidden h-full justify-start bg-card border rounded-lg">
        <section className="w-full h-48 flex gap-1 flex-col justify-center items-center border rounded-lg">
          <Avatar className=" h-10 w-10 flex-shrink-0 rounded-full bg-primary mr-2">
            <AvatarImage
              src={otherUser.image as string}
              alt="AV"
              className="rounded-full"
            />
            <AvatarFallback>AV</AvatarFallback>
            <AvatarStatus />
          </Avatar>
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">{statusTest}</p>
          </div>
        </section>
        <section className="w-full h-24 border rounded-lg flex flex-col justify-center items-start gap-2 p-4">
          {!data.isGroup && (
            <>
              <p className="scroll-m-20 text-md font-semibold tracking-tight">
                Joined On
              </p>
              <p className="text-muted-foreground text-sm">
                 {joinedDate}
              </p>
            </>
          )}
        </section>
        <section className="w-full h-24 border rounded-lg flex flex-col justify-center items-start gap-2 p-4">
          {!data.isGroup && (
            <>
              <p className="scroll-m-20 text-md font-semibold tracking-tight">
                Email
              </p>
              <p className="text-muted-foreground text-sm">{otherUser.email}</p>
            </>
          )}
        </section>
        <section className="w-full flex  h-12 mb-4 justify-center">
          <Button
            onClick={() => { onClose(); setIsDelete(!isDelete); }}
            className="p-0 w-full h-10 bg-destructive flex items-center justify-center"
          >
            <IoTrash size={20} />
          </Button>
        </section>
      </aside>
      <div className={clsx("hidden", isOpen && "block")}>
        <Drawer open={isOpen} onOpenChange={setOpen}>
          <DrawerContent className="h-4/5 border-none">
            <DrawerHeader>
              <DrawerTitle>
                <aside className="w-full h-full flex flex-col items-start gap-2">
                  <section className="w-full h-48 flex gap-1 flex-col justify-center items-center">
                    <Avatar className=" h-10 w-10 flex-shrink-0 rounded-full bg-primary mr-2">
                      <AvatarImage
                        src={otherUser.image as string}
                        alt="AV"
                        className="rounded-full"
                      />
                      <AvatarFallback>AV</AvatarFallback>
                      <AvatarStatus />
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold">{title}</h3>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">
                        {statusTest}
                      </p>
                    </div>
                  </section>
                  <section className="w-full h-24 border rounded-lg flex flex-col justify-center items-start gap-2 p-4">
                    {!data.isGroup && (
                      <>
                        <p className="scroll-m-20 text-md font-semibold tracking-tight">
                          Joined On
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {joinedDate}
                        </p>
                      </>
                    )}
                  </section>
                  <section className="w-full h-24 border rounded-lg flex flex-col justify-center items-start gap-2 p-4">
                    {!data.isGroup && (
                      <>
                        <p className="scroll-m-20 text-md font-semibold tracking-tight">
                          Email
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {otherUser.email}
                        </p>
                      </>
                    )}
                  </section>
                </aside>
              </DrawerTitle>
              {/* <DrawerDescription>{statusTest}</DrawerDescription> */}
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose>
                <div className="w-full flex items-center justify-end">
                  <Button
                    onClick={() => { onClose(); setIsDelete(!isDelete); }}
                    className="p-0 w-32 h-10 bg-destructive flex items-center justify-center"
                  >
                    <IoTrash size={20} />
                  </Button>
                </div>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </>
  );
};

export default ProfileDrawer;
