export const ORG = {
  name: "Khanyisa Disability Center",
  tagline: "Giving Hands in Need",
  motto: "A Safe, Supportive and Empowering Place",
  npoNumber: "203-302",
  founded: "2018",
  chairperson: "Pretty W Dhlomo",
  membersServed: 120,
  householdsAssisted: 60,
  volunteers: 20,
  yearsOfService: 7,
  officeBearers: 6,
} as const;

export const ADDRESSES = {
  registered: "12227 cnr Caledon & Shrew Street, Nellmapius Ext 22, Heatherly, Pretoria, 0122",
  clubhouse: "10935 Black Egret Street, Nellmapius Ext 22, Heatherly, 0122",
  allocatedLand: "150m × 200m plot at 12227 cnr Caledon & Shrew Street",
} as const;

export const CONTACTS = [
  {
    name: "Mr Pretty Dhlomo",
    role: "Chairperson",
    phone: "073 343 3411",
    email: "Prettydhlomo@yahoo.com",
    whatsapp: "https://wa.me/27733433411",
  },
  {
    name: "Gosiame Lucia Jiane",
    role: "Office Bearer",
    phone: "084 849 6848",
    email: "Mashiloanetheorem@gmail.com",
    whatsapp: "https://wa.me/27848496848",
  },
  {
    name: "Miss Thoko Mabunda",
    role: "Office Bearer",
    phone: "078 324 7367",
    email: "mabundathoko5@gmail.com",
    whatsapp: "https://wa.me/27783247367",
  },
] as const;

export const MISSION =
  "To uplift, care for, and empower persons living with disabilities, ensuring they are seen, heard, and actively participating in their daily lives.";

export const VISION =
  "A world where persons with disabilities are valued, included, and thriving members of their communities.";

export const NEEDS = [
  { icon: "fence", label: "Fencing", description: "The center needs to be fenced all around for safety and security" },
  { icon: "truck", label: "TLB Machinery", description: "To clear and clean the allocated land for the future center" },
  { icon: "accessibility", label: "Mobility Aids", description: "Wheelchairs, crutches, and walking sticks for members in need" },
  { icon: "utensils", label: "Food & Water", description: "Food parcels and nutritional supplies for meetings and distribution" },
  { icon: "spray-can", label: "Cleaning Equipment", description: "Mops, brooms, buckets, Sunlight soap, cleaning cloths, gloves, laundry soap" },
  { icon: "shovel", label: "Yard Tools", description: "Shovels, spades, rakes, wheelbarrow for maintaining the center" },
  { icon: "monitor", label: "Office Equipment", description: "Chairs, tables, computers/laptops, stationery for daily operations" },
] as const;

export const MILESTONES = [
  {
    year: "2018–2020",
    title: "Volunteer Program Launch",
    description: "Volunteer program assisted over 60 households in Nellmapius Ext 22 with essential household support and care.",
  },
  {
    year: "2023",
    title: "Soup Kitchen Initiative",
    description: "1-day soup kitchen initiative brought nourishment and joy to the community.",
  },
  {
    year: "2024",
    title: "Mobility Aid Distribution",
    description: "Successfully secured free wheelchairs, crutches, and walking sticks for those in need.",
  },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our Work" },
  { href: "/impact", label: "Impact" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/register", label: "Register" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    title: "Home-Based Care",
    description:
      "Volunteers visit homes of persons with disabilities in Nellmapius and Mamelodi. They clean homes, do laundry, and provide essential household support.",
    images: ["/images/homecare-laundry-indoor.jpg", "/images/homecare-laundry-outdoor.jpg", "/images/volunteers-yardwork.jpg"],
  },
  {
    title: "Health Support",
    description:
      "Accompany members to monthly clinic and hospital check-ups. Provide mobility aids including wheelchairs, crutches, and walking sticks.",
    images: ["/images/volunteer-carrying-member.jpg", "/images/wheelchair-new.jpg"],
  },
  {
    title: "Skills Training & Development",
    description:
      "Programs in woodwork, carpentry, and other trades to foster independence, confidence, and employability.",
    images: [],
  },
  {
    title: "Food Security & Nutrition",
    description:
      "Organize food parcels from donors. Soup kitchen initiatives to nourish the community.",
    images: ["/images/food-parcel-distribution.jpg"],
  },
  {
    title: "Community Outreach",
    description:
      "Engagement initiatives promoting inclusivity and social cohesion. Community gatherings and support groups.",
    images: ["/images/community-gathering.jpg"],
  },
] as const;
