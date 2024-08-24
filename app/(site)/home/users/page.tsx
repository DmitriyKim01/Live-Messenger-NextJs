import EmptyState from "@/components/custom/empty";
import AsideComponent from "@/app/(site)/home/users/components/aside";
import getUsers from "@/app/api/actions/getUsers";
import getCurrentUser from "@/app/api/actions/getCurrentUser";
import { BodyCustom } from "@/components/custom/body";

export default async function UsersPage() {
  const users = await getUsers();
  return (
    <BodyCustom>
      <AsideComponent users={users} />
      <section className="h-full flex-1 border rounded-lg bg-card md:flex hidden justify-center items-center">
        <EmptyState />
      </section>
    </BodyCustom>
  );
}
