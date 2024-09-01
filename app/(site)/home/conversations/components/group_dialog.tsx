"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";
import type { User } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface GroupDialogProps {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  users?: User[];
}

const GroupDialog: React.FC<GroupDialogProps> = ({
  isModalOpen,
  setIsModalOpen,
  users,
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      name: "",
      members: [],
    },
  });

  const members = watch("members");

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setIsLoading(true);
    axios
      .post("/api/conversations", {
        ...data,
        isGroup: true,
      })
      .then(() => {
        router.refresh();
        setIsModalOpen(false);
      })
      .catch(() => {
        toast({
          title: "An error occurred!",
          description: "Unable to create group chat",
          variant: "destructive",
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a Group Chat</DialogTitle>
          <DialogDescription>
            Easily create a group chat with your friends
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="my-6">
          <div className="space-y-6">
            <div className="flex flex-col w-full gap-4">
              <Label>Choose Name</Label>
              <Input
                id="name"
                name="name"
                disabled={isLoading}
                required
                className="border rounded-lg"
              />
            </div>
            <div className="flex flex-col w-full gap-4">
              <Label>Add Members</Label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Members" />
                </SelectTrigger>
                <SelectContent>
                  {users?.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <div className="w-full flex flex-col justify-center items-center mt-8">
              <Button type="submit" className="w-full">
                Create Group
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default GroupDialog;
