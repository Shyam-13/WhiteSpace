export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface PillarItem {
  number: string;
  title: string;
  aboutSummary: string;
  serviceSummary: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  image?: string;
  initials: string;
  rating: number;
  projectTag: string;
  review: string;
}

export const COMPANY_INFO = {
  name: 'WHITE SPACE',
  tagline: 'DESIGN AND BUILD',
  fullTitle: 'WHITE SPACE — Design and Build',
  address:
    '1st floor, Akshar Heights, 120, opp. Pedak Road, 2-Gandhi Smruti Society, Patel Nagar, Arya Nagar, Rajkot, Gujarat 360003',
  shortAddress: 'Akshar Heights, Opp. Pedak Road, Rajkot, Gujarat 360003',
  phone: '+91 7405043570',
  phoneHref: 'tel:+917405043570',
  email: 'studio@whitespace-designbuild.com',
  emailHref: 'mailto:studio@whitespace-designbuild.com',
  instagram: 'https://www.instagram.com/',
  artboxxPreviewUrl: 'https://www.artboxxstudio.com/designs/design/3FO3MMAKMP7B/show',
  mapEmbedUrl: 'https://www.google.com/maps?q=22.3069455,70.8258879&z=16&output=embed',
  emailJs: {
    serviceId: 'service_8r58znk',
    templateId: 'template_oeatx2s',
    publicKey: '6WMQJU7HpjPqXL1aN',
  },
};

export const ABOUT_CONTENT = {
  eyebrow: 'Design and Build Company · Rajkot, Gujarat',
  headline: 'Founded in 2018 as Aarambh Consulting Engineering',
  paragraphs: [
    'At White Space, a leading architecture firm in Rajkot, we bring Architecture, Interior Design, and Civil Works together under one accountable roof — guided by one core promise: One Team. One Vision. Complete Execution. Turnkey Solutions.',
    'Established in 2018 as Aarambh Consulting Engineering and backed by 50+ completed projects across Rajkot, Gujarat, our studio delivers architectural planning & design, residential interior design, commercial interior design, and civil construction services from concept through final handover.',
  ],
  trustEyebrow: 'Why Choose White Space',
  trustHeadline: 'Crafted Through Design, Engineering & Turnkey Execution',
  trustLead:
    'With 50+ projects delivered since 2018, we unite architectural planning, civil works in Rajkot, and interior craftsmanship under one cohesive team for predictable timelines and uncompromised quality.',
  images: ['/img/properties/2/4.webp', '/img/carousel-8.webp'],
};

export const FOUNDER_CONTENT = {
  eyebrow: 'About the Founder',
  name: 'Akshay',
  role: 'Founder & Principal Consultant',
  headline: 'Built on Engineering Precision & Hands-On Stewardship',
  quote:
    'A space endures when thoughtful design, honest materials, and disciplined site execution are guided under one roof from first sketch to final handover.',
  paragraphs: [
    'With over 10+ years of experience across residential architecture, interior environments, and turnkey builds, Akshay founded the practice on a straightforward principle: clients deserve one accountable partner from concept through completion.',
    'Rather than separating design vision from construction reality, his approach bridges structural engineering, spatial planning, 3D visualization, and day-to-day site supervision—ensuring every brick, joint, lighting detail, and finish aligns with the original intent.',
  ],
  image: '/img/founder-avatar.jpg',
  highlights: [
    { label: 'Focus', value: 'Architecture, Interiors & Turnkey Build' },
    { label: 'Approach', value: 'Single-Point Design & Site Supervision' },
    { label: 'Base', value: 'Rajkot, Gujarat' },
  ],
};

export const PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Design Approach',
    aboutSummary:
      'We follow a client-first design approach—balancing aesthetics, daylight, and functionality so every project leaves a lasting impression.',
    serviceSummary:
      'We follow a client-first design approach—listening to your vision, analyzing site requirements, and crafting spaces that balance beauty, comfort, and sustainability.',
  },
  {
    number: '02',
    title: 'Innovative Solutions',
    aboutSummary:
      'Our studio combines modern 3D visualization, smart space planning, and technical engineering tailored to each project’s unique context.',
    serviceSummary:
      'Our team delivers practical architectural solutions by uniting modern 3D modeling, spatial efficiency, and contemporary construction methods.',
  },
  {
    number: '03',
    title: 'Project Management',
    aboutSummary:
      'With a structured yet flexible workflow, we ensure transparent communication, cost clarity, and seamless execution from start to handover.',
    serviceSummary:
      'From concept to completion, we manage every phase with precision—safeguarding quality, budget discipline, and on-time turnkey delivery.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'architecture',
    number: '01',
    title: 'Architecture',
    subtitle: 'Architectural Planning & Design',
    description:
      'As an established architecture firm in Rajkot, we craft climate-responsive layouts, structural concepts, and modern elevations balancing beauty and longevity.',
    deliverables: ['Conceptual Massing & Elevation', 'Structural Coordination', 'Working Drawings & Detailing'],
    image: '/img/properties/2/4.webp',
  },
  {
    id: '3d-animation',
    number: '02',
    title: '3D Visualization',
    subtitle: 'Photorealistic Walkthroughs',
    description:
      'Experience your residential or commercial build before civil work begins with realistic 3D models, daylight studies, and interior walkthroughs.',
    deliverables: ['3D Exterior & Interior Renders', 'Walkthrough Animations', 'Material & Lighting Previews'],
    image: '/img/properties/7/2.webp',
  },
  {
    id: 'house-planning',
    number: '03',
    title: 'House Planning',
    subtitle: 'Smart Spatial Engineering',
    description:
      'Purposeful architectural planning & design for independent tenements, villas, and apartments across Rajkot, Gujarat — maximizing light, flow, and comfort.',
    deliverables: ['2D Floor Plans & Circulation', 'Daylight & Ventilation Studies', 'Vastu-Aligned Space Optimization'],
    image: '/img/properties/7/1.webp',
  },
  {
    id: 'interior-design',
    number: '04',
    title: 'Interior Design',
    subtitle: 'Residential & Commercial Interiors',
    description:
      'Our interior designers in Rajkot tailor functional residential interior design and refined commercial interior design for homes, offices, and showrooms.',
    deliverables: ['Material & Finish Palettes', 'Custom Millwork & Lighting', 'Residential & Commercial Interiors'],
    image: '/img/carousel-4.webp',
  },
  {
    id: 'renovation',
    number: '05',
    title: 'Renovation',
    subtitle: 'Structural & Interior Renewal',
    description:
      'Upgrade existing properties in Rajkot with strengthened civil structures, modernized services, and cohesive contemporary interiors.',
    deliverables: ['Structural Assessment', 'Facade & Spatial Renewal', 'Modern MEP Integration'],
    image: '/img/carousel-8.webp',
  },
  {
    id: 'construction',
    number: '06',
    title: 'Civil Works & Construction',
    subtitle: 'Turnkey Construction Solutions',
    description:
      'Complete civil construction services and civil works in Rajkot backed by turnkey construction solutions — from foundation excavation to final handover.',
    deliverables: ['End-to-End Site Execution', 'Civil Construction Supervision', 'On-Time Turnkey Handover'],
    image: '/img/properties/9/3.webp',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Yesha Vora',
    role: 'Local Guide · Verified Client',
    image: '/img/testimonial-1.png',
    initials: 'YV',
    rating: 5,
    projectTag: 'Interior Design',
    review:
      'Balanced layout with clear purpose and flow. Timeless furniture choices that are elegant and functional. Neutral color palettes create a classic look, complemented by layered lighting and personal décor that reflects individual style.',
  },
  {
    name: 'Meet Bhut',
    role: 'Residential Client',
    image: '/img/testimonial-2.png',
    initials: 'MB',
    rating: 5,
    projectTag: 'Turnkey Execution',
    review:
      'Excellent and fabulous execution across the entire build. Very satisfied with the design detailing, finish quality, and timely delivery.',
  },
  {
    name: 'Karan Khoyani',
    role: 'Homeowner Client',
    image: '/img/testimonial-3.png',
    initials: 'KK',
    rating: 5,
    projectTag: 'Design & Build',
    review:
      'Cooperative, transparent, and dedicated from day one. Provides complete design-and-build solutions—from structural brickwork to the final interior finishes, everything was handled masterfully.',
  },
  {
    name: 'Jay Mak',
    role: 'Local Guide · Verified Client',
    image: '/img/testimonial-4.png',
    initials: 'JM',
    rating: 5,
    projectTag: 'Construction',
    review:
      'Anyone looking for hassle-free construction should choose WHITE SPACE. Experienced team delivering great quality work within the committed timeline and budget.',
  },
  {
    name: 'Nidhi Patel',
    role: '4 BHK Flat Homeowner',
    initials: 'NP',
    rating: 5,
    projectTag: 'House Planning & Interiors',
    review:
      'Every square foot of our flat feels purposeful and airy. The 3D walkthrough helped us finalize every wardrobe, ceiling cove, and marble finish before site work even started.',
  },
  {
    name: 'Rohan Mehta',
    role: '4 BHK Tenament Client',
    initials: 'RM',
    rating: 5,
    projectTag: 'Architecture & Elevation',
    review:
      'Clean structural planning paired with warm exterior and staircase detailing. Regular site supervision ensured zero surprises during construction.',
  },
  {
    name: 'Pooja Jadeja',
    role: 'Salon & Residence Owner',
    initials: 'PJ',
    rating: 5,
    projectTag: 'Mixed-Use Turnkey',
    review:
      'Combining a commercial salon space with our family residence required smart zoning. The lighting, acoustic privacy, and finish quality exceeded our expectations.',
  },
  {
    name: 'Harshil Gohil',
    role: 'Studio & Office Client',
    initials: 'HG',
    rating: 5,
    projectTag: 'Workspace Interiors',
    review:
      'From acoustic paneling to custom workstations and fluted glass doors, our workspace feels calm, organized, and welcoming for clients.',
  },
  {
    name: 'Devanshi Shah',
    role: 'Home Renovation Client',
    initials: 'DS',
    rating: 5,
    projectTag: 'Renovation',
    review:
      'They transformed an older layout into a bright, contemporary home without compromising structural strength—delivering clean finishes right on schedule.',
  },
  {
    name: 'Siddharth Bhatt',
    role: 'Residential Villa Client',
    initials: 'SB',
    rating: 5,
    projectTag: 'Full Turnkey Build',
    review:
      'Clear budgets, dependable material guidance, and genuine attention to detail across plumbing, electricals, millwork, and final handover.',
  },
];
