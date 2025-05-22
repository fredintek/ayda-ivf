import React from "react";
import { motion } from "framer-motion";
import { SidebarDataType } from "./data";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

type Props = {
  activeSidebarLink: string;
  setActiveSidebarLink: React.Dispatch<React.SetStateAction<string>>;
  data: SidebarDataType;
};

const SidebarLink = ({
  activeSidebarLink,
  setActiveSidebarLink,
  data,
}: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations();

  const isOpen = data.slug === activeSidebarLink;
  const Icon = data.icon;

  const handleLinkClick = () => {
    setActiveSidebarLink(isOpen ? "" : data.slug);
    router.push(data.slug);
  };

  return (
    <div className="relative w-full transition-all duration-300 ease-in overflow-hidden">
      <motion.div
        onClick={handleLinkClick}
        whileTap={{ scale: 0.9 }}
        className={`${
          pathname.startsWith(data.slug)
            ? "text-ayda-pink-dark"
            : "text-ayda-black"
        }  flex items-center gap-4 cursor-pointer hover:text-ayda-pink-dark transition-colors duration-300 ease-in`}
      >
        <Icon />
        <p>{t(data.name)}</p>
      </motion.div>
    </div>
  );
};

export default SidebarLink;
