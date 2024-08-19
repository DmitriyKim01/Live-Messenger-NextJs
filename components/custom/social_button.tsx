import { Button } from "@/components/ui/button";
import { IconType } from "react-icons";

interface SocialButtonProps {
  icon: IconType;
  style?: string;
  title: string;
  onClick: () => void;
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  icon: Icon,
  style,
  title,
  onClick
}) => {
  return (
    <Button type="button" variant="outline" className={style} onClick={onClick}>
      <div className="flex justify-center">
        <Icon/>
        <small className="ml-2 text-sm font-medium leading-none">{title}</small>
      </div>
    </Button>
  )
}

export default SocialButton