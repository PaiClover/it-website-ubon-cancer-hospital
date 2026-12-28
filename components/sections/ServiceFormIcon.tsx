import type { ServiceFormIconKey } from "@/data/service-forms";
import {
  CloudIcon,
  LayoutGridIcon,
  MailIcon,
  ServerIcon,
  WifiIcon,
} from "@/components/ui/Icons";

export function ServiceFormIcon({
  icon,
  className = "h-4 w-4",
}: {
  icon: ServiceFormIconKey;
  className?: string;
}) {
  switch (icon) {
    case "mail":
      return <MailIcon className={className} />;
    case "workspace":
      return <LayoutGridIcon className={className} />;
    case "wifi":
      return <WifiIcon className={className} />;
    case "nas":
      return <ServerIcon className={className} />;
    case "cloud":
      return <CloudIcon className={className} />;
  }
}

export const SERVICE_FORM_ICON_COLORS: Record<ServiceFormIconKey, string> = {
  mail: "text-light-sea-green-300 dark:text-light-sea-green-500",
  workspace: "text-amber-glow-300 dark:text-amber-glow-500",
  wifi: "text-light-sea-green-400 dark:text-frozen-water-400",
  nas: "text-honey-bronze-300 dark:text-honey-bronze-500",
  cloud: "text-frozen-water-200 dark:text-frozen-water-500",
};
