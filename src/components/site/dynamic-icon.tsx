import { IconType } from "react-icons";
import * as Fa6Icons from "react-icons/fa6";
import * as FaIcons from "react-icons/fa";
import * as LuIcons from "react-icons/lu";
import * as MdIcons from "react-icons/md";
import * as HiIcons from "react-icons/hi2";
import * as RiIcons from "react-icons/ri";
import * as FiIcons from "react-icons/fi";
import * as BiIcons from "react-icons/bi";
import * as IoIcons from "react-icons/io5";

// Combined icon registry covering the vast majority of react-icons packages
const iconRegistry: Record<string, IconType> = {
  ...Fa6Icons,
  ...FaIcons,
  ...LuIcons,
  ...MdIcons,
  ...HiIcons,
  ...RiIcons,
  ...FiIcons,
  ...BiIcons,
  ...IoIcons,
};

interface DynamicIconProps {
  name?: string;
  custom?: string;
  className?: string;
}

export function DynamicIcon({
  name,
  custom,
  className = "h-4 w-4",
}: DynamicIconProps) {
  const resolveIcon = (iconName?: string): IconType | null => {
    if (!iconName) return null;
    return iconRegistry[iconName] || null;
  };

  // 1. Try resolving primary 'name' prop
  const PrimaryIcon = resolveIcon(name);
  if (PrimaryIcon) {
    return <PrimaryIcon className={className} />;
  }

  // 2. Try resolving 'custom' fallback string
  const CustomIcon = resolveIcon(custom);
  if (CustomIcon) {
    return <CustomIcon className={className} />;
  }

  // 3. Ultimate Fallback Icon
  const FallbackIcon = Fa6Icons.FaGlobe;
  return <FallbackIcon className={className} />;
}
