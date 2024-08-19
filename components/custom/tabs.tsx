import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { AuthForm } from "@/components/custom/form";
import { SeparatorComponent } from "@/components/custom/separator";
import { SocialForm } from "@/components/custom/social_form";
import { CardComponent } from "@/components/custom/card";

export type AuthFormType = "Login" | "Register";
export const LOGIN: AuthFormType = "Login";
export const REGISTER: AuthFormType = "Register";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Car } from "lucide-react";

export const TabsComponent = () => {
  return (
    <Tabs defaultValue={LOGIN} className="w-[400px]">
      {/* Tabs Navbar */}
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value={LOGIN}>{LOGIN}</TabsTrigger>
        <TabsTrigger value={REGISTER}>{REGISTER}</TabsTrigger>
      </TabsList>
      {/* Tabs Content */}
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
