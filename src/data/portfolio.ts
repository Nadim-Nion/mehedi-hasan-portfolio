export type PortfolioDocument = { title: string; detail: string; url: string };
type Publication = PortfolioDocument & { label: string; journal?: string };
type Credential = PortfolioDocument & { thumbnail: string };
export const nav = [
  "Home",
  "About",
  "Experience",
  "Education",
  "Research",
  "Credentials",
  "Gallery",
  "Contact",
];
export const email = "mehedipstuhasan@gmail.com";
export const skills = [
  "Fish nutrition",
  "Water quality",
  "Histopathology",
  "SPSS",
  "Fisheries monitoring",
  "Farmer surveys",
];
export const historySections = [
  {
    name: "Experience",
    label: "Professional roles",
    entries: [
      {
        title: "Onboard Observer",
        organization:
          "Department of Fisheries · Chattogram · April 2022 - October 2025",
        description:
          "Recorded catch composition and fishing operations and monitored compliance with fisheries regulations.",
      },
      {
        title: "Technical Service Officer",
        organization:
          "Renata Limited · Mirpur 7, Dhaka · March 2021 - November 2021",
        description:
          "Provided technical support and maintained relationships with clients.",
      },
    ],
  },
  {
    name: "Education",
    label: "Academic background",
    entries: [
      {
        title: "M.Sc. in Aquaculture",
        organization: "Patuakhali Science and Technology University",
        description:
          "Studied how natural food and formulated feed affect rohu fry.",
      },
      {
        title: "B.Sc. in Fisheries",
        organization: "Patuakhali Science and Technology University",
        description:
          "Investigated the training needs of fish farmers in Dumki.",
      },
    ],
  },
];
export const publications: Publication[] = [
  {
    title:
      "Comparative Effects of Natural Food, Formulated Feed, and Their Combination on Growth, Survival, and Feed Efficiency of Rohu (Labeo rohita) Fry",
    detail: "First author · 30(6), 1479–1491",
    url: "4.pdf",
    label: "Journal article · 2026",
    journal: "Egyptian Journal of Aquatic Biology & Fisheries",
  },
  {
    title:
      "The Potential Impact of Probiotics on the Liver Histology of Stinging Catfish, Heteropneustes fossilis",
    detail: "Co-author · 30(6), 277–293",
    url: "5.pdf",
    label: "Journal article · 2026",
    journal: "Egyptian Journal of Aquatic Biology & Fisheries",
  },
  {
    title:
      "Training and extension needs assessment for sustainable aquaculture at Dumki upazila",
    detail: "Undergraduate thesis · Abstract",
    url: "6.pdf",
    label: "Thesis abstract",
  },
];
export const credentials: Credential[] = [
  {
    title: "Onboard Observers Skill Development on Highly Migratory Stocks",
    detail: "Department of Fisheries · 2025",
    url: "0.pdf",
    thumbnail: "0-thumb.jpg",
  },
  {
    title: "Safe Use of Laboratory Ventilation Equipment",
    detail: "ESCO Biological Safety Institute · 2019",
    url: "1.pdf",
    thumbnail: "1-thumb.jpg",
  },
  {
    title: "Professional Customer Service",
    detail: "Service Solutions Ltd. · 2023",
    url: "2.pdf",
    thumbnail: "2-thumb.jpg",
  },
  {
    title: "Vice President, Shalbon Student Welfare Association",
    detail: "PSTU · Student leadership",
    url: "3.pdf",
    thumbnail: "3-thumb.jpg",
  },
];
export const photos = [
  {
    src: "11.webp",
    category: "Fieldwork",
    title: "Pond sampling in Bangladesh",
  },
  { src: "31.webp", category: "Training", title: "Onboard observer training" },
  { src: "35.webp", category: "Campus", title: "Graduation at PSTU" },
  { src: "20.webp", category: "Fieldwork", title: "Aquaculture laboratory" },
  {
    src: "37.webp",
    category: "Fieldwork",
    title: "Visiting a fish farming site",
  },
  { src: "22.webp", category: "Training", title: "Water quality workshop" },
  { src: "6.webp", category: "Campus", title: "Student recognition ceremony" },
  { src: "24.webp", category: "Campus", title: "PSTU convocation, 2020" },
  { src: "34.webp", category: "Training", title: "Fisheries team meeting" },
  {
    src: "29.webp",
    category: "Campus",
    title: "Exploring the specimen collection",
  },
  { src: "41.webp", category: "Campus", title: "Annual general meeting, 2019" },
  { src: "12.webp", category: "Fieldwork", title: "Examining a water sample" },
];
