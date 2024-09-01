import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardComponent } from "@/app/(site)/(index)/components/card";

export type AuthFormType = "Login" | "Register";
export const LOGIN: AuthFormType = "Login";
export const REGISTER: AuthFormType = "Register";

export const TabsComponent = () => {
  return (
    <Tabs defaultValue={LOGIN} className="w-[400px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value={LOGIN}>{LOGIN}</TabsTrigger>
        <TabsTrigger value={REGISTER}>{REGISTER}</TabsTrigger>
      </TabsList>

      <TabsContent value={LOGIN}>
        <CardComponent type={LOGIN} />
      </TabsContent>

      <TabsContent value={REGISTER}>
        <CardComponent type={REGISTER} />
      </TabsContent>
    </Tabs>
  );
};

export default TabsComponent;
