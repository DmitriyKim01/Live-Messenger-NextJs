import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { AuthForm } from "@/components/custom/form";
import { SeparatorComponent } from "@/components/custom/separator";
import { SocialForm } from "@/components/custom/social_form";
import { AuthFormType } from "@/components/custom/tabs";

interface AuthFormProps {
  type: AuthFormType;
}

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const CardComponent: React.FC<AuthFormProps> = ({ type }) => {
  return (
    <Card>
    <CardHeader>
      <CardTitle>{type}</CardTitle>
      <CardDescription>
        Enter your email below to {type.toLocaleLowerCase()} your account
      </CardDescription>
    </CardHeader>

    <CardContent className="space-y-2">
      <AuthForm type={type} buttonText={type} />
    </CardContent>

    <CardFooter className="flex flex-col justify-center">
      <SeparatorComponent message="OR CONTINUE WITH" />
      <SocialForm />
    </CardFooter>
  </Card>
  )
}

export default CardComponent