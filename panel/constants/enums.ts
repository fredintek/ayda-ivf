export enum PageTypeEnum {
  DEFAULT = "default",
  FAQ = "faq",
  TREATMENT = "treatment",
  HOME = "home",
}

export enum SectionTypeEnum {
  DEFAULT = "default",
  FAQ = "faq",
}

export interface Page {
  key: string;
  title: string;
  type: string;
  slug: string;
  subPages?: Page[] | null;
}

export enum RoleType {
  Editor = "editor",
  Admin = "admin",
  Viewer = "viewer",
}
