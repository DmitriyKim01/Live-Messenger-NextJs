import { AuthForm } from "@/components/custom/auth_form/form";
import { SeparatorComponent } from "@/components/custom/auth_form/separator";
import { SocialForm } from "@/components/custom/auth_form/social_form";
import { AuthFormType } from "@/components/custom/auth_form/tabs";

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

      <CardContent className="space-y-2 pb-2">
        <AuthForm type={type}  />
      </CardContent>

      <CardFooter className="flex flex-col justify-center">
        <SeparatorComponent message="OR CONTINUE WITH" />
        <SocialForm />
      </CardFooter>
    </Card>
  );
};

export default CardComponent;
