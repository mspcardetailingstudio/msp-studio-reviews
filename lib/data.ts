// Centralized content for MSP Car Detailing Studio.
// Replace image URLs and copy with real studio photography & verified reviews.

export const studio = {
  name: "MSP Car Detailing Studio",
  shortName: "MSP",
  tagline: "Precision in every Detail, Perfection in every Shine.",
  phone: "+91 78991 65620",
  whatsapp: "917899165620",
  email: "mspcardetailingstudio@gmail.com",
  address:
    "Maruti Service Point, Madhuvana, K. Shankar Shetty, #10, Block 28, 2nd Stage, Sriramapura, Mysuru, Karnataka — 570023",
  mapsUrl:
    "https://maps.google.com/?q=Maruti+Service+Point+Block+28+2nd+Stage+Sriramapura+Mysuru+570023",
  contacts: [
    { name: "Mithun Shetty", phone: "+91 78991 65620", tel: "+917899165620" },
    { name: "Shashith Shetty", phone: "+91 74835 93673", tel: "+917483593673" },
  ],
  hours: [
    { day: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
    { day: "Sunday", time: "10:00 AM – 5:00 PM" },
  ],
  socials: {
    instagram: "https://instagram.com/mspcardetailingstudio",
  },
};

export const trustStats = [
  { label: "Google Rating", value: 4.8, suffix: "/5", decimals: 1 },
  { label: "Verified Reviews", value: 176, suffix: "+", decimals: 0 },
  { label: "Cars Detailed", value: 3200, suffix: "+", decimals: 0 },
  { label: "Years of Craft", value: 8, suffix: "+", decimals: 0 },
];

export type Review = {
  name: string;
  category: "Quality" | "Ceramic Coating" | "Paint Protection" | "Customer Service";
  rating: number;
  text: string;
  vehicle: string;
};

export const reviews: Review[] = [
  {
    name: "Arjun Mehta",
    category: "Ceramic Coating",
    rating: 5,
    text: "The 9H ceramic coat on my Mercedes looks like glass under sunlight. Water just refuses to sit on the panels. Two months on, it still beads perfectly.",
    vehicle: "Mercedes-Benz C300",
  },
  {
    name: "Priya Raghavan",
    category: "Quality",
    rating: 5,
    text: "Every swirl mark and scratch on my five-year-old hatchback was corrected. The paint depth and clarity now looks better than the showroom finish.",
    vehicle: "Hyundai Creta",
  },
  {
    name: "Karthik Iyer",
    category: "Paint Protection",
    rating: 5,
    text: "Self-healing PPF on the bonnet and bumper survived a gravel stretch without a single chip. Completely invisible finish, zero yellowing so far.",
    vehicle: "Audi Q5",
  },
  {
    name: "Sneha Kulkarni",
    category: "Customer Service",
    rating: 5,
    text: "From the first WhatsApp message to pickup, the team explained every step, sent progress photos, and delivered exactly on the promised date.",
    vehicle: "Tata Nexon",
  },
  {
    name: "Rohit Desai",
    category: "Ceramic Coating",
    rating: 5,
    text: "Booked the full ceramic package for my new SUV before the first wash. The gloss level is unreal and maintenance washes take half the time now.",
    vehicle: "Mahindra XUV700",
  },
  {
    name: "Ananya Reddy",
    category: "Quality",
    rating: 5,
    text: "The interior deep clean removed years of stains from the seats. Leather feels supple again and the cabin smells brand new.",
    vehicle: "Toyota Fortuner",
  },
  {
    name: "Vikram Nair",
    category: "Paint Protection",
    rating: 5,
    text: "Full-body PPF wrap took three days and the attention to edge wrapping was meticulous. Worth every rupee for a car I plan to keep long term.",
    vehicle: "BMW 3 Series",
  },
  {
    name: "Megha Pillai",
    category: "Customer Service",
    rating: 5,
    text: "They picked up the car from my office, kept me updated with photos through the process, and dropped it back detailed inside and out.",
    vehicle: "Kia Seltos",
  },
];

export const services = [
  {
    title: "Car Detailing & Polishing",
    description:
      "Multi-stage machine polishing and full detailing that removes swirls and embeds a deep, showroom-grade shine into every panel.",
    tag: "01",
    image:
      "https://images.unsplash.com/photo-1607603750909-408e193868c7?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Ceramic & PPF Coating",
    description:
      "Layered 9H ceramic coatings and self-healing Paint Protection Film for long-lasting gloss and shielding against chips, scratches and UV fade.",
    tag: "02",
    image:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Exterior & Interior Cleaning",
    description:
      "Decontamination wash, clay treatment and deep cabin cleaning — upholstery, dashboards and AC vents restored to a fresh, sanitised finish.",
    tag: "03",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Body Parts & Spares",
    description:
      "Genuine and quality automobile body parts and spares sourced and supplied for repairs, restorations and replacements.",
    tag: "04",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1600&auto=format&fit=crop",
  },
];

export const whyChoose = [
  {
    title: "Certified Detailers",
    description:
      "Every technician is trained on premium coating and PPF application standards, with ongoing certification refreshers.",
  },
  {
    title: "Premium-Grade Products",
    description:
      "We use globally recognised ceramic, polish and film brands — never diluted or generic alternatives.",
  },
  {
    title: "Climate-Controlled Studio",
    description:
      "A dust-free, temperature-controlled bay ensures coatings cure correctly and finishes stay flawless.",
  },
  {
    title: "Transparent Process",
    description:
      "Photo and video updates at every stage, so you see exactly what's happening to your car, when.",
  },
  {
    title: "Written Warranty",
    description:
      "Every ceramic coating and PPF job is backed by a documented warranty against peeling, yellowing and degradation.",
  },
  {
    title: "Doorstep Pickup & Drop",
    description:
      "Complimentary pickup and drop within city limits for full detailing and protection packages.",
  },
];

export const beforeAfterSets = [
  {
    title: "Full Paint Correction",
    before:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1600&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Interior Deep Clean",
    before:
      "https://images.unsplash.com/photo-1605164598806-6ca37def4ee0?q=80&w=1600&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1619551964570-5d09d6422f9c?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Ceramic Coating Gloss",
    before:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1600&auto=format&fit=crop",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1400&auto=format&fit=crop",
    alt: "Detailed black sedan under studio lighting",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1400&auto=format&fit=crop",
    alt: "Close-up of glossy ceramic-coated paint",
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1400&auto=format&fit=crop",
    alt: "Detailer polishing a car bonnet",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1400&auto=format&fit=crop",
    alt: "Reflection of studio lights on car body panel",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1400&auto=format&fit=crop",
    alt: "Luxury car wheel close-up after detailing",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1400&auto=format&fit=crop",
    alt: "PPF application on car bumper",
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1607603750909-408e193868c7?q=80&w=1400&auto=format&fit=crop",
    alt: "Polishing machine on car door panel",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=1400&auto=format&fit=crop",
    alt: "Detailed car interior with clean leather seats",
    span: "normal",
  },
];

export const googleReviews = [
  { name: "Aditya S.", text: "Best detailing studio in Mysuru, hands down. Ceramic coating job was flawless.", rating: 5 },
  { name: "Farah Khan", text: "My 6-year old car looks brand new. Paint correction results exceeded expectations.", rating: 5 },
  { name: "Suresh Babu", text: "Professional team, transparent pricing, and timely delivery. Highly recommend the PPF package.", rating: 5 },
  { name: "Divya M.", text: "Interior detailing removed stains I thought were permanent. Smells amazing now.", rating: 5 },
  { name: "Naveen K.", text: "Booked via WhatsApp, got pickup and drop, and the finish quality is top notch.", rating: 5 },
  { name: "Lakshmi R.", text: "The headlight restoration made a huge difference for night driving. Great value.", rating: 5 },
  { name: "Imran A.", text: "Attention to detail is incredible — even the door jambs were cleaned perfectly.", rating: 5 },
  { name: "Pooja S.", text: "Ceramic coating still beading water after 4 months. Very happy with the durability.", rating: 5 },
];
