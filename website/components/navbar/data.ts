export type navLinksType = {
  name: string;
  slug: string;
  subpage: any;
};

export const navLinks: navLinksType[] = [
  {
    name: "About Us",
    slug: "#",
    subpage: [
      {
        name: "Why Us",
        slug: "why-us",
      },
      {
        name: "Our Team",
        slug: "#",
      },
      {
        name: "Our Prices",
        slug: "#",
      },
      {
        name: "Our Success Rates",
        slug: "#",
      },
    ],
  },
  {
    name: "Treatments",
    slug: "#",
    subpage: [
      {
        name: "In Vitro Fertilization (IVF) - ICSI",
        slug: "#",
      },
      {
        name: "Egg Donation",
        slug: "#",
      },
      {
        name: "Sperm Donation",
        slug: "#",
      },
      {
        name: "Embryo Donation",
        slug: "#",
      },
      {
        name: "Egg Freezing",
        slug: "#",
      },
      {
        name: "Ovarian And Endometrial PRP",
        slug: "#",
      },
      {
        name: "Acupuncture",
        slug: "#",
      },
    ],
  },
  {
    name: "Trip",
    slug: "#",
    subpage: null,
  },
  {
    name: "FAQ",
    slug: "#",
    subpage: null,
  },
  {
    name: "Communication",
    slug: "#",
    subpage: null,
  },
];
