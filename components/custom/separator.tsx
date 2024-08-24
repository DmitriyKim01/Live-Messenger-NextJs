import { Separator } from "@/components/ui/separator";

interface SeparatorComponentProps {
  message: string;
}

export const SeparatorComponent: React.FC<SeparatorComponentProps> = ({
  message,
}) => {
  return (
    <div className="my-4 flex items-center w-full justify-center">
      <Separator className="flex-grow" />
      <p className="mx-4 text-sm text-muted-foreground whitespace-nowrap flex-shrink-0">
        {message}
      </p>
      <Separator className="flex-grow" />
    </div>
  );
};

export default SeparatorComponent;
