import {
  FolderOpenOutlined,
  HomeOutlined,
  UserOutlined,
} from "@ant-design/icons";

export type SidebarDataType = {
  name: string;
  slug: string;
  subpages: null | Omit<SidebarDataType, "subpages">[];
  icon: any;
};

export const sidebarData: SidebarDataType[] = [
  {
    name: "DASHBOARD",
    slug: "/dashboard/analytics",
    subpages: null,
    icon: HomeOutlined,
  },
  {
    name: "USERS",
    slug: "/dashboard/users",
    subpages: null,
    icon: UserOutlined,
  },
  {
    name: "PAGES",
    slug: "/dashboard/pages",
    subpages: null,
    icon: FolderOpenOutlined,
  },
];
