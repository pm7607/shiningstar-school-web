import { img, type SchoolImage } from "./assets";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Facilities", href: "/facilities" },
  { label: "Activities", href: "/activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

/* ───────────── Academics ───────────── */

export type AcademicLevel = {
  key: string;
  name: string;
  standards: string;
  range: [number, number];
  text: string;
  focus: string[];
  image: SchoolImage;
  tone: "sky" | "gold" | "leaf" | "royal";
};

export const academicLevels: AcademicLevel[] = [
  {
    key: "primary",
    name: "Primary Section",
    standards: "Standards 1 to 5",
    range: [1, 5],
    text: "We provide a strong foundation in basic subjects to help students develop reading, writing, and problem-solving skills.",
    focus: ["Reading", "Writing", "Problem-solving"],
    image: img("facilities/classroom-primary"),
    tone: "gold",
  },
  {
    key: "upper-primary",
    name: "Upper Primary Section",
    standards: "Standards 6 to 8",
    range: [6, 8],
    text: "Students are introduced to advanced subjects and concepts that prepare them for secondary education.",
    focus: ["Advanced subjects", "Concept building", "Secondary readiness"],
    image: img("facilities/classroom-upper"),
    tone: "sky",
  },
  {
    key: "secondary",
    name: "Secondary Section",
    standards: "Standards 9 to 10",
    range: [9, 10],
    text: "We prepare students for the GSEB Board Examination with proper guidance, regular tests, and academic support.",
    focus: ["GSEB Board preparation", "Regular tests", "Academic support"],
    image: img("facilities/classroom-secondary-2"),
    tone: "leaf",
  },
];

/** Published on the About Us page: "Commerce stream for 11th and 12th standards". */
export const higherSecondary = {
  name: "Higher Secondary – Commerce",
  standards: "Standards 11 and 12",
  text: "The Commerce stream for Standards 11 and 12 prepares students for careers in business, finance, and management.",
};

/* ───────────── Facilities ───────────── */

export type FacilityIcon = "presentation" | "monitor" | "library" | "trees" | "bus" | "cctv";

export type Facility = {
  key: string;
  name: string;
  text: string;
  icon: FacilityIcon;
  image?: SchoolImage;
};

export const facilities: Facility[] = [
  {
    key: "smart-classrooms",
    name: "Smart Classrooms",
    text: "Projector-equipped smart classrooms bring lessons to life with visual, engaging learning.",
    icon: "presentation",
    image: img("facilities/smart-classroom"),
  },
  {
    key: "computer-lab",
    name: "Computer Laboratory",
    text: "A dedicated computer lab where students build digital skills and confidence with technology.",
    icon: "monitor",
  },
  {
    key: "library",
    name: "Library",
    text: "A school library that encourages reading habits, curiosity and independent learning.",
    icon: "library",
  },
  {
    key: "playground",
    name: "Playground",
    text: "Open green grounds for sports, practice and play – from volleyball to karate and archery.",
    icon: "trees",
    image: img("school/campus-lawn"),
  },
  {
    key: "transport",
    name: "Transportation Facility",
    text: "School buses provide safe and reliable transportation for students to and from the campus.",
    icon: "bus",
    image: img("school/school-buses"),
  },
  {
    key: "cctv",
    name: "CCTV Security",
    text: "CCTV security across the campus helps keep a safe and supportive environment for every child.",
    icon: "cctv",
  },
];

/* ───────────── Activities & achievements ───────────── */

export const sports = [
  {
    name: "Karate",
    text: "Students train in karate on the school ground, building discipline, focus and fitness.",
    images: [img("activities/karate-team"), img("activities/karate-practice")],
  },
  {
    name: "Archery",
    text: "Archery practice sessions help students develop concentration, patience and precision.",
    images: [img("activities/archery"), img("activities/archery-karate")],
  },
  {
    name: "Volleyball & team sports",
    text: "Our teams train and compete together, learning teamwork and sportsmanship.",
    images: [img("activities/volleyball-team"), img("activities/sports-group")],
  },
];

/** Achievements documented in the school's own posters and newspaper coverage. */
export const achievements = [
  {
    key: "science",
    label: "Science",
    title: "First in the district at the National Science Seminar",
    text: "Student Kristi Rupapara secured first place in the district-level National Science Seminar, presenting on “Indian Energy Basket 2047: Prospects and Challenges” – a result covered by local newspapers.",
    image: img("achievements/science-press-1"),
  },
  {
    key: "elocution",
    label: "Elocution",
    title: "First prize in a cluster-level elocution competition",
    text: "Student Doga Vaidehi won first place in the cluster-level elocution competition held under the Seva Sankalp Abhiyan.",
    image: img("achievements/elocution-first-prize"),
  },
  {
    key: "dlss",
    label: "Sports",
    title: "Selections to the District Level Sport School (DLSS), Jamnagar",
    text: "Many of our students have been selected for the District Level Sport School (DLSS) in Jamnagar district – a proud moment for their families and villages across the region.",
    image: img("achievements/dlss-group"),
  },
];

/** Event names published on the school's existing blog. */
export const celebrations = [
  "Annual Function Celebration",
  "Sports Day",
  "Independence Day Celebration",
];
