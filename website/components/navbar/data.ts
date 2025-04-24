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
    slug: "#",
    subpage: [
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
    subpage: null,
  },
  {
    name: "FAQ",
    slug: "faq",
    subpage: null,
  },
  {
    name: "Communication",
    slug: "communication",
    subpage: null,
  },
];
