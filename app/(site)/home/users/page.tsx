
import EmptyState from "@/components/custom/empty";
import AsideComponent from "@/app/(site)/home/users/components/aside";
import getUsers from "@/app/api/actions/getUsers";
import getCurrentUser from "@/app/api/actions/getCurrentUser";

export default async function UsersPage () {
  const users = await getUsers();
  const currentUser = await getCurrentUser();
  return (
    <section className=" p-2 md:p-5  max-md:rounded-sm border border-neutral-200 dark:border-neutral-700 bg-background flex  gap-2 flex-1 w-full h-full">
    <AsideComponent users={users}/>
    <section className="h-full flex-1 border rounded-lg bg-card md:flex hidden justify-center items-center">
      <EmptyState />
    </section>
  </section>
  )
}
