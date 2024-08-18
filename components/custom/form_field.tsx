import { Control, FieldValues, ControllerRenderProps } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface FormFieldProps<T extends FieldValues> {
  control: any;
  name: string;
  label: string;
  placeholder?: string;
  type?: string;

}

export const FormFieldComponent = <T extends FieldValues>({ control, name, placeholder, type, label }: FormFieldProps<T>) => {
  return (
    <FormField
        control={control}
        name={name}
        render={({ field }) => {
          return (
            <FormItem>
              <FormLabel>{label}</FormLabel>
              <FormControl>
                <Input
                  placeholder={placeholder}
                  type={type}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          );
        }}
      />
  );
};

export default FormFieldComponent;
