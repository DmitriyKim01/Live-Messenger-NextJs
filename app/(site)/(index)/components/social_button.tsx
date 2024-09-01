import { Button } from "@/components/ui/button";
import { IconType } from "react-icons";
import { Loader2 } from "lucide-react"


interface SocialButtonProps {
  icon: IconType;
  style?: string;
  title: string;
  disabled?: boolean;
  onClickEvent: () => void;
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  icon: Icon,
  style,
  title,
  disabled,
  onClickEvent,
}) => {
  return (
    <Button
      type="button"
      variant="outline"
      className={style}
      onClick={onClickEvent}
      disabled={disabled}
    >
      {!disabled && (
        <div className="flex justify-center">
          <Icon />
          <small className="ml-2 text-sm font-medium leading-none">
            {title}
          </small>
        </div>
      )}
      {disabled && (
        <div className="flex justify-center">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Please wait
        </div>
      )}
    </Button>
  );
};

export default SocialButton;
