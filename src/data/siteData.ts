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
  eyebrow: 'About WHITE SPACE',
  headline: 'A Design and Build Studio for Architecture That Endures',
  paragraphs: [
    'At WHITE SPACE, we specialize in creating modern, elegant, and functional architectural designs that bring your vision to life. With a passion for spatial clarity and a commitment to quality, we ensure every project blends aesthetic restraint with practical engineering.',
    'For over 10+ years, our team has partnered with homeowners, businesses, and communities to deliver innovative architecture, sustainable structures, and refined interiors. From initial concept and 3D visualization to turnkey construction, every detail reflects comfort, precision, and durability.',
  ],
  trustEyebrow: 'Why Choose WHITE SPACE',
  trustHeadline: 'Crafted Through Design, Engineering & Turnkey Execution',
  trustLead:
    'We believe trust is built through clarity, craftsmanship, and accountability. By uniting architectural design, structural strategy, and disciplined project execution under one studio, we deliver spaces without compromise.',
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
    subtitle: 'Structural & Spatial Form',
    description:
      'We design innovative, functional, and sustainable spaces that bring your vision to life with a balance of beauty and practicality.',
    deliverables: ['Conceptual Massing & Elevation', 'Structural Coordination', 'Working Drawings & Detailing'],
    image: '/img/properties/2/4.webp',
  },
  {
    id: '3d-animation',
    number: '02',
    title: '3D Animation',
    subtitle: 'Photorealistic Visualization',
    description:
      'Experience your project before construction with realistic 3D models, walkthroughs, and visualizations for confident decision-making.',
    deliverables: ['3D Exterior & Interior Renders', 'Walkthrough Animations', 'Live Interactive Design Preview'],
    image: '/img/properties/7/2.webp',
  },
  {
    id: 'house-planning',
    number: '03',
    title: 'House Planning',
    subtitle: 'Smart Residential Layouts',
    description:
      'Smart and detailed planning for modern homes, ensuring comfort, durability, and efficient use of every square foot of space.',
    deliverables: ['2D Floor Plans & Circulation', 'Daylight & Ventilation Studies', 'Space Optimization'],
    image: '/img/properties/7/1.webp',
  },
  {
    id: 'interior-design',
    number: '04',
    title: 'Interior Design',
    subtitle: 'Bespoke Living & Workspaces',
    description:
      'Transform your interiors into stylish, functional, and comfortable spaces that reflect your lifestyle and spatial rhythm.',
    deliverables: ['Material & Finish Palettes', 'Custom Millwork & Lighting', 'Residential & Office Interiors'],
    image: '/img/carousel-4.webp',
  },
  {
    id: 'renovation',
    number: '05',
    title: 'Renovation',
    subtitle: 'Adaptive Remodeling',
    description:
      'Upgrade and reimagine existing structures with modern designs and smart solutions while preserving structural strength and charm.',
    deliverables: ['Structural Assessment', 'Facade & Spatial Renewal', 'Modern Systems Integration'],
    image: '/img/carousel-8.webp',
  },
  {
    id: 'construction',
    number: '06',
    title: 'Construction',
    subtitle: 'Turnkey Execution',
    description:
      'From foundation to finishing, we deliver high-quality construction services with precision, reliability, and on-time execution.',
    deliverables: ['End-to-End Site Execution', 'Quality & Material Supervision', 'On-Time Turnkey Handover'],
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
