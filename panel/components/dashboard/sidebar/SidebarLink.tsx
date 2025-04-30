import { RightOutlined } from "@ant-design/icons";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { sidebarData, SidebarDataType } from "./data";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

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
  const topBoxRef = useRef<HTMLDivElement>(null);
  const mainBoxRef = useRef<HTMLDivElement>(null);

  const [maxHeight, setMaxHeight] = useState<number | undefined>(undefined);

  const isOpen = data.slug === activeSidebarLink;
  const hasSubpages = data.subpages && data.subpages?.length > 0;
  const activeUrl = pathname.replace("/dashboard/", "");

  const findParentNameBySlug = (
    parentSlug: string,
    activeUrl: string
  ): boolean => {
    for (let category of sidebarData) {
      // Check if subpages exist for the category
      if (category.subpages) {
        // Find the subpage that matches the given activeUrl
        const foundSubpage = category.subpages.find((subpage) =>
          activeUrl.startsWith(subpage.slug)
        );
        if (foundSubpage) {
          return category.slug === parentSlug;
        }
      }
    }
    return false; // Return null if the slug is not found
  };

  const handleLinkClick = () => {
    if (hasSubpages) {
      setActiveSidebarLink(isOpen ? "" : data.slug);
    } else {
      setActiveSidebarLink(isOpen ? "" : data.slug);
      router.push(data.slug);
    }
  };

  useLayoutEffect(() => {
    if (isOpen && hasSubpages && mainBoxRef.current) {
      setMaxHeight(mainBoxRef.current.scrollHeight);
    } else if (topBoxRef.current) {
      setMaxHeight(topBoxRef.current.scrollHeight);
    }
  }, [isOpen, hasSubpages]);

  return (
    <div
      style={{
        maxHeight,
      }}
      ref={mainBoxRef}
      className="relative w-full transition-all duration-300 ease-in overflow-hidden"
    >
      {/* top */}
      <motion.div
        onClick={handleLinkClick}
        whileTap={{ scale: 0.9 }}
        ref={topBoxRef}
        className={`${
          activeUrl.startsWith(data.slug) ||
          findParentNameBySlug(data.slug, activeUrl)
            ? "text-ayda-pink-dark"
            : "text-ayda-black"
        }  flex items-center justify-between cursor-pointer hover:text-ayda-pink-dark transition-colors duration-300 ease-in`}
      >
        <p>{data.name}</p>
        {hasSubpages && (
          <RightOutlined
            className={`transition-transform duration-300 ease-in text-xs md:sm ${
              isOpen ? "rotate-90" : "rotate-0"
            }`}
          />
        )}
      </motion.div>

      {/* bottom */}
      {hasSubpages && (
        <div className="mt-1 flex flex-col gap-2 pl-4">
          {data.subpages?.map((page, idx: number) => (
            <Link
              href={page.slug}
              key={idx}
              className={`${
                activeUrl.startsWith(page.slug)
                  ? "text-ayda-pink-dark"
                  : "text-ayda-black"
              } hover:text-ayda-pink-light transition-colors duration-300 ease-in`}
            >
              {page.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SidebarLink;
