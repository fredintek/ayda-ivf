export type SidebarDataType = {
  name: string;
  slug: string;
  subpages: null | Omit<SidebarDataType, "subpages">[];
};

export const sidebarData: SidebarDataType[] = [
  {
    name: "DASHBOARD",
    slug: "/dashboard/analytics",
    subpages: null,
  },
  {
    name: "USERS",
    slug: "/dashboard/users",
    subpages: null,
  },
  {
    name: "PAGES",
    slug: "/dashboard/pages",
    subpages: null,
  },
];
