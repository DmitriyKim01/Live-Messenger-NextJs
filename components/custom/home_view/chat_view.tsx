import EmptyState from "@/components/custom/home_view/empty";

export const ChatViewComponent = () => {
  const array = [1, 2, 3, 4];
  const array2 = [1, 2];
  return (
      <section className=" p-2 md:p-5  max-md:rounded-sm border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex  gap-2 flex-1 w-full h-full">
        <aside className="h-full lg:w-80 md:w-60 w-full rounded-lg  bg-gray-100 dark:bg-neutral-800"></aside>
        <section className="h-full flex-1  rounded-lg bg-gray-100 dark:bg-neutral-800 md:flex hidden justify-center items-center">
          <EmptyState />
        </section>
      </section>
  );
};

export default ChatViewComponent;
