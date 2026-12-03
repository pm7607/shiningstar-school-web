/**
 * Single source of truth for verified school information.
 * Source: https://shiningstar.school/ (Home, About Us, Contact Us) and
 * the school's own published posters / press clippings in the assets folder.
 * Do not add statistics, awards or claims that are not verified by the school.
 */

export const site = {
  name: "Shining Star School",
  shortName: "Shining Star",
  url: "https://shiningstar.school",
  tagline: "Every great journey begins with a dream.",
  description:
    "Shining Star School, Sarvaniya (Kalavad, Jamnagar) – a GSEB-affiliated school established in 2014, offering quality education in English and Gujarati medium from Standard 1 to 10.",
  established: 2014,
  board: "Gujarat Secondary and Higher Secondary Education Board (GSEB)",
  boardShort: "GSEB",
  mediums: ["English Medium", "Gujarati Medium"] as const,
  timing: "7:30 AM to 12:30 PM",

  contact: {
    phones: [
      { display: "+91 98254 26444", href: "tel:+919825426444" },
      { display: "+91 83206 95840", href: "tel:+918320695840" },
    ],
    email: "ssschool07@gmail.com",
    address: {
      lines: ["At. Sarvaniya,", "Tal. Kalavad (Shitla),", "Dist. Jamnagar,", "Gujarat – 361160"],
      locality: "Sarvaniya",
      taluka: "Kalavad (Shitla)",
      district: "Jamnagar",
      state: "Gujarat",
      postalCode: "361160",
      country: "IN",
    },
    /** No verified coordinates are published – these links search for the school by name & address. */
    mapsQuery: "Shining Star School, Sarvaniya, Kalavad, Jamnagar, Gujarat 361160",
  },

  registration: [
    { label: "Gujarati Medium Registration Number", value: "24100909102" },
    { label: "English Medium Registration Number", value: "24100903936" },
  ],

  social: [{ label: "YouTube", href: "https://www.youtube.com/@SHINING_STAR_SCHOOL" }],
} as const;

export const mapsLinks = {
  search: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.mapsQuery)}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.contact.mapsQuery)}`,
  embed: `https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapsQuery)}&output=embed`,
};

/** About content (from the About Us page). */
export const about = {
  intro:
    "Shining Star School, established in 2014, is a well-known educational institution located at Sarvaniya, Taluka Kalavad (Shitla), District Jamnagar, Gujarat. The school is affiliated with the Gujarat Secondary and Higher Secondary Education Board (GSEB) and provides quality education in both English and Gujarati medium.",
  commitment:
    "Our school is committed to delivering academic excellence while nurturing discipline, confidence, and strong moral values among students. With a team of dedicated teachers and modern facilities, we create a positive learning environment that supports the overall development of every child.",
  teachers:
    "Our school has qualified and caring teachers who focus on providing quality education and personal attention to every student, helping them understand subjects clearly and succeed academically.",
  philosophy:
    "Shining Star School is dedicated to delivering quality education using modern teaching methods and experienced teachers. Since its establishment in 2014, the school has been committed to shaping responsible citizens and future leaders. We believe that education is the key to success, and every child deserves the opportunity to shine.",
  vision:
    "To provide quality education that empowers students with knowledge, discipline, and confidence to become responsible citizens and successful individuals.",
  mission:
    "Our mission is to provide quality education in a safe and disciplined environment while supporting the overall development of every student.",
  development:
    "We provide modern facilities such as smart classrooms, computer lab, library, playground, and safe transportation to support effective learning and overall student development.",
  environment:
    "With CCTV security and a friendly atmosphere, we ensure a safe and supportive environment where students can learn with confidence.",
  journey: [
    {
      year: "2014",
      title: "School Establishment",
      text: "Shining Star School was founded in Sarvaniya with the vision to provide quality education and build a strong academic foundation for students.",
    },
    {
      year: "2019",
      title: "Growth and Development",
      text: "Within five years, the school expanded its facilities and improved teaching methods to enhance the learning experience for students.",
    },
    {
      year: "Today",
      title: "Present and Continuous Progress",
      text: "Shining Star School continues to grow with modern facilities, dedicated teachers, and a strong focus on academic excellence and overall student development.",
    },
  ],
  admission:
    "Admissions at Shining Star School are conducted through an offline process at the school office. Parents are welcome to visit the campus to collect the admission form and receive complete guidance from the school staff.",
};

/** "Why choose us" pillars (Home page). */
export const pillars = [
  {
    title: "Quality Education",
    text: "Strong academic learning through experienced teachers and a well-structured curriculum that helps students build a solid foundation for their future.",
  },
  {
    title: "Modern Facilities",
    text: "Smart classrooms, a computer lab, library, playground and transportation facilities support effective learning and student development.",
  },
  {
    title: "Safe & Caring Environment",
    text: "With CCTV security and a friendly atmosphere, we ensure a safe and supportive environment where students can learn with confidence.",
  },
];

/** Parent testimonials – exactly as published on the existing website. */
export const testimonials = [
  {
    quote:
      "Shining Star School provides excellent education with caring teachers. My child has improved in both studies and confidence.",
    name: "Jayesh",
    role: "Parent",
  },
  {
    quote:
      "I am very happy with the discipline and safe environment of the school. The teachers give personal attention to every student.",
    name: "Dinesh",
    role: "Parent",
  },
  {
    quote:
      "The school focuses not only on academics but also on sports and cultural activities. It is a great place for children's overall development.",
    name: "Raj",
    role: "Parent",
  },
];
