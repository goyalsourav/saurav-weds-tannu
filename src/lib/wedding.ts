import hero from "@/assets/hero.webp.asset.json";
import groomWatermark from "@/assets/family-groom-watermark.webp.asset.json";
import brideWatermark from "@/assets/family-bride-watermark.webp.asset.json";
import haldat from "@/assets/haldat-ganesha.webp.asset.json";
import baan from "@/assets/baan.webp.asset.json";
import bhaat from "@/assets/bhaat.webp.asset.json";
import sangeet from "@/assets/sangeet.webp.asset.json";
import baraat from "@/assets/baraat.webp.asset.json";
import paanigrahan from "@/assets/paanigrahan.webp.asset.json";
import reception from "@/assets/reception.webp.asset.json";
import sunlitArch from "@/assets/couple-sunlit-arch.jpeg.asset.json";
import palaceMoment from "@/assets/couple-palace-moment.jpeg.asset.json";
import gardenMoment from "@/assets/couple-garden-moment.jpeg.asset.json";
import eveningDance from "@/assets/couple-evening-dance.jpeg.asset.json";
import sparklingCelebration from "@/assets/couple-sparkling-celebration.jpeg.asset.json";

export const heroImage = hero.url;

export const COUPLE_PHOTOS = [
  { image: sunlitArch.url, alt: "Saurav and Tannu by a sunlit yellow archway", width: 853, height: 1280, portrait: true },
  { image: eveningDance.url, alt: "Saurav and Tannu dancing beneath evening lights", width: 853, height: 1280, portrait: true },
  { image: sparklingCelebration.url, alt: "Saurav and Tannu holding hands surrounded by sparkling lights", width: 854, height: 1280, portrait: true },
  { image: palaceMoment.url, alt: "Saurav and Tannu sharing a smile beside a carved palace pillar", width: 1280, height: 853, portrait: false },
  { image: gardenMoment.url, alt: "Saurav and Tannu holding hands in a sunlit garden", width: 1536, height: 1024, portrait: false },
];

export const RSVP_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSddJ6cJU0c1G88ybDJh2td_HzcYD03E5gbVLzwVMsPpLn1lrg/viewform";

// Baraat: 19 Jan 2027, 1:00 PM IST
export const WEDDING_TIME_UTC = Date.UTC(2027, 0, 19, 7, 30);

export const RESIDENCE = "Residence, Road No. 5";
export const BHAVAN = "Omkarmal Bhawan, Kantabanji";
export const BHAVAN_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Omkarmal+Bhawan+Kantabanji";

export type WeddingEvent = {
  id: string;
  name: string;
  tagline: string;
  day: string;
  date: string;
  weekday: string;
  time: string;
  venue: string;
  image: string;
  alt: string;
};

export const EVENTS: WeddingEvent[] = [
  {
    id: "haldat",
    name: "Haldat",
    tagline: "An auspicious beginning with sacred puja and blessings.",
    day: "15",
    date: "15th January 2027",
    weekday: "Friday",
    time: "4:00 PM",
    venue: RESIDENCE,
    image: haldat.url,
    alt: "Lord Ganesha surrounded by flowers for Haldat",
  },
  {
    id: "baan",
    name: "Baan",
    tagline: "Sacred rituals at home, wrapped in the blessings of our elders.",
    day: "16",
    date: "16th January 2027",
    weekday: "Saturday",
    time: "10:00 AM",
    venue: RESIDENCE,
    image: baan.url,
    alt: "Illustration of the Baan ceremony",
  },
  {
    id: "bhaat",
    name: "Bhaat / Mayra",
    tagline: "The maternal family arrives with love, gifts and blessings.",
    day: "18",
    date: "18th January 2027",
    weekday: "Monday",
    time: "11:00 AM",
    venue: BHAVAN,
    image: bhaat.url,
    alt: "Illustration of the Bhaat ceremony",
  },
  {
    id: "sangeet",
    name: "Sangeet",
    tagline: "An evening of music, dance and celebration.",
    day: "18",
    date: "18th January 2027",
    weekday: "Monday",
    time: "8:00 PM",
    venue: BHAVAN,
    image: sangeet.url,
    alt: "Illustration of the couple dancing at the sangeet",
  },
  {
    id: "baraat",
    name: "Baraat",
    tagline: "The groom's joyous procession to his bride.",
    day: "19",
    date: "19th January 2027",
    weekday: "Tuesday",
    time: "1:00 PM",
    venue: BHAVAN,
    image: baraat.url,
    alt: "Illustration of the groom arriving on a horse",
  },
  {
    id: "paanigrahan",
    name: "Paanigrahan",
    tagline: "Sacred pheras, joining two hearts for a lifetime.",
    day: "19",
    date: "19th January 2027",
    weekday: "Tuesday",
    time: "4:00 PM",
    venue: BHAVAN,
    image: paanigrahan.url,
    alt: "Faceless illustration of the bride and groom taking pheras around the sacred fire",
  },
  {
    id: "reception",
    name: "Reception",
    tagline: "An evening to bless the newlyweds.",
    day: "19",
    date: "19th January 2027",
    weekday: "Tuesday",
    time: "7:00 PM",
    venue: BHAVAN,
    image: reception.url,
    alt: "Illustration of the couple at the reception",
  },
];

export const FAMILY_WELCOME = {
  presak: "Smt Manju Devi",
  vinit: "Premlata - Jayprakash Agrawal",
  groomParty:
    "Motilal, Omprakash (Kunuram), Arjunlal, Vinod, Lalit, Pradeep, Deepak, Shyamal, and the entire Kansal family",
  swagatotsuk: [
    "Lalita–Sajan ji", "Kamlesh–Suresh ji", "Pratibha–Rupesh ji",
    "Karishma–Vijit ji", "Suman–Pawan ji", "Sheetal–Shrikant ji",
    "Ekta–Prabhat ji", "Radha–Neeraj ji", "Gajal–Mehul ji",
  ],
  guests: ["Khushbu–Manish", "Neha–Vinay", "Shaivi–Ganesh", "Sapna–Ankit", "Apurva–Mayank"],
  elders: ["Pushpa Devi", "Usha Devi", "Manju Devi", "Meena Devi", "Chanchal Devi"],
  memory: [
    "Late Shri Gopal Prasad Agrawal", "Late Shri Ramesh Kumar Agrawal",
    "Late Shri Anil Kumar Agrawal", "Late Shri Gaurav Agrawal",
  ],
  maternalElders: "Late Shri Satyanarayan and Late Shrimati Chameli Devi",
  maternal: [
    "Shyam Agrawal (Bhawanipatna)", "Shankar Agrawal (Kesinga)",
    "Sajan Agrawal (Bhawanipatna)", "Anil Agrawal (Bhawanipatna)", "Mohan Agrawal (Kesinga)",
  ],
  brideParty: [
    [
      "Late Shri Jaganlal Ji Agrawal",
      "Sahji Shri Sunil Agrawal",
      "Shri Shyam Agrawal",
      "National Auto Centre (Jashpur Road, Pathalgaon)",
      "Shri Jagan Trading (Raipur)",
      "Ramkumar Murarilal (BPCL Dealer, Pathalgaon)",
      "Vishal Enterprises (Pathalgaon)",
      "National Motors (Raipur)",
      "New Attraction Gift Gallery (Pathalgaon)",
      "Om & Company (Raipur)",
      "Big Mint Pvt. Ltd., Steel Mint (Raipur)",
    ],
  ],
  groomPartyGroups: [
    ["Late Shri Raghunath Rai Ji Agrawal"],
    ["Late Shri Puranmal Gopal Prasad Agrawal"],
    ["Kansal Marketings"],
    ["Ramesh Kumar, Pradeep Kumar", "Utkal Cycle Store"],
    ["Shri Shyam Agencies", "9M India Private Limited", "Loyal Auto Mobiles", "Shri Gaurishankar Cycle Store", "Murlidhar Vinod Kumar"],
    ["Banshidhar Lalit Kumar", "Mahalakshmi Rice Mill"],
  ],
  sweet: [
    "Ankur, Alisha, Krishna",
    "Nehal, Diya, Sreejal, Viraj, Sharav, Krisha, Veda, Krishav",
    "Advika, Shaurya, Aadya, Anvi, Kashvi, Varnika, Vivaan",
  ],
};

export const FAMILIES = [
  {
    name: "Saurav",
    watermark: groomWatermark.url,
    relation: "Son of",
    parents: ["Smt. Manju Devi", "Lt. Shri Gopal Prasad Ji Agrawal"],
    grandRelation: "Grandson of",
    grandparents: ["Lt. Smt. Gita Devi", "Lt. Shri Puranmal Ji Agrawal"],
  },
  {
    name: "Tannu",
    watermark: brideWatermark.url,
    relation: "Daughter of",
    parents: ["Smt. Saroj Devi", "Sahji Shri Sunil Agrawal"],
    grandRelation: "Granddaughter of",
    grandparents: ["Lt. Smt. Ghisi Devi", "Lt. Shri Jaganlal Ji Agrawal"],
  },
];
