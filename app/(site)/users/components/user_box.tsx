"use client";
import { User } from '@prisma/client'
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useMutation } from 'react-query';
import axios from 'axios';
import { toast } from '@/components/ui/use-toast';
import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from '@/components/ui/avatar';

interface UserBoxProps {
  user: User;
}

const UserBox: React.FC<UserBoxProps> = ({user}) => {
  const router = useRouter();

  const {mutate: createUserConversation, isLoading} = useMutation(async () => {
    axios.post('/api/conversations', {
      userId: user.id
    })
  },
{
  onSuccess: (data: any) => {
    router.push(`/conversations/${data.data.id}`)
  },
  onError: (error) => {
    console.log(error);
    toast({
      variant: 'destructive',
      title: 'Failed to create conversation',
      duration: 3000,
      description: 'Something went wrong, please try again'
    });
  }
});

  return (
    <div onClick={() => {createUserConversation}}
      className='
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
      '
    >
      <Avatar className=" h-9 w-9 flex-shrink-0 rounded-full bg-primary"  >
        <AvatarImage src={user.image as string} alt="AV" className="rounded-full" />
        <AvatarFallback>AV</AvatarFallback>
        <AvatarStatus/>
      </Avatar>
    </div>
  )
}

export default UserBox