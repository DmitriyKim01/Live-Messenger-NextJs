"use client";
import { User } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { useMutation } from "react-query";
import axios from "axios";
import { toast } from "@/components/ui/use-toast";
import {useState} from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar";

interface UserBoxProps {
  user: User;
}

const UserBox: React.FC<UserBoxProps> = ({ user }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = useCallback(() => {
    setIsLoading(true);
    console.log("test")
    axios.post('/api/conversations', {
      userId: user.id
    })
    .then((data) => {
      router.push(`/conversations/${data.data.id}`);
    })
    .finally(() => {
      setIsLoading(false);
    });
  }, [user, router]);

  return (
    <div
      onClick={handleClick}
      className="
        w-full
        relative
        flex
        items-center
        space-x-3
        bg-muted
        border
        hover:border-primary
        p-3
        hover:bg-accent
        rounded-lg
        transition
        cursor-pointer
      "
    >
      <Avatar className=" h-9 w-9 flex-shrink-0 rounded-full bg-primary">
        <AvatarImage
          src={user.image as string}
          alt="AV"
          className="rounded-full"
        />
        <AvatarFallback>AV</AvatarFallback>
        <AvatarStatus />
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="focus:outline-none">
          <div className="flex flex-col justify-between items-between mb-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserBox;
