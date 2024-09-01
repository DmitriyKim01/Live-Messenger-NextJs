export const BodyCustom = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <section className=" p-2 md:p-5  max-md:rounded-sm  border bg-background flex  gap-2 flex-1 w-full md:h-full h-[50%]">
      {children}
    </section>
  );
};

export default BodyCustom;
