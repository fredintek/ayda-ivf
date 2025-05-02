export type SidebarDataType = {
  name: string;
  slug: string;
  subpages: null | Omit<SidebarDataType, "subpages">[];
};

export const sidebarData: SidebarDataType[] = [
  {
    name: "Analytics",
    slug: "analytics",
    subpages: null,
  },
  {
    name: "Users",
    slug: "users",
    subpages: null,
  },
  {
    name: "About Us",
    slug: "about-us",
    subpages: [
      {
        name: "Why Us",
        slug: "why-us",
      },
      {
        name: "Our Team",
        slug: "our-team",
      },
      {
        name: "Our Prices",
        slug: "our-prices",
      },
      {
        name: "Our Success Rates",
        slug: "our-success-rates",
      },
    ],
  },
  {
    name: "Treatments",
    slug: "treatments",
    subpages: [
      {
        name: "In Vitro Fertilization (IVF) - ICSI",
        slug: "in-vitro-fertilization-(ivf)-icsi",
      },
      {
        name: "Egg Donation",
        slug: "egg-donation",
      },
      {
        name: "Sperm Donation",
        slug: "sperm-donation",
      },
      {
        name: "Embryo Donation",
        slug: "embryo-donation",
      },
      {
        name: "Egg Freezing",
        slug: "egg-freezing",
      },
      {
        name: "Ovarian And Endometrial PRP",
        slug: "ovarian-and-endometrial-prp",
      },
      {
        name: "Acupuncture",
        slug: "accupuncture",
      },
    ],
  },
  {
    name: "Trip",
    slug: "trip",
    subpages: null,
  },
  {
    name: "FAQ",
    slug: "faq",
    subpages: null,
  },
  {
    name: "Communication",
    slug: "communication",
    subpages: null,
  },

  {
    name: "Parent",
    slug: "parent",
    subpages: null,
  },
  {
    name: "Parent with children",
    slug: "parent-with-children",
    subpages: [
      {
        name: "test 1",
        slug: "test-1",
      },
      {
        name: "test 2",
        slug: "test-2",
      },
    ],
  },
];
