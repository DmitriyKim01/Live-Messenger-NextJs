"use client";

import { User } from '@prisma/client'
import UserBox from './user_box';
import { Separator } from '@/components/ui/separator';

interface UserListProps {
  users: User[];
}

const AsideComponent: React.FC<UserListProps> = ({users}) => {
 
  return (
    <aside className="
    h-full 
    p-4
    lg:w-80 
    md:w-60 
    w-full 
    rounded-lg  
    bg-card
    border
    block
    left-0
    ">
      <div className='flex flex-col gap-2'>
        <div className='flex-col'>
          <div className='className="scroll-m-20 text-xl font-semibold tracking-tight '>
            People
          </div>
          <Separator orientation='horizontal' className='my-4 bg-primary' />
        </div>
        {users.map((user) => (
          <UserBox key={user.id} user={user}/>
        ))}
      </div>

    </aside>
  )
}

export default AsideComponent