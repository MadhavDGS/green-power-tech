// ─── Company Information ────────────────────────────────────────────────────

export const COMPANY = {
  name: 'Green Power Tech',
  tagline: 'Powering Tomorrow, Today',
  description:
    'India\'s trusted manufacturer of premium power equipment and energy solutions, serving homes and businesses nationwide with cutting-edge inverters, batteries, UPS systems, and solar technology.',
  phone: '+91-8045910957',
  email: 'info@greenpowertech.in',
  address: 'Mundka Industrial Area, New Delhi, Delhi 110041',
  gst: '07GLDPS6541G2ZS',
  hours: 'Mon - Sat: 9:00 AM - 7:00 PM',
  responseRate: 94,
  established: 2011,
  employees: '11 to 25 People',
  legalStatus: 'Proprietorship',
  turnover: '40 L - 1.5 Cr',
  natureOfBusiness: 'Manufacturer',
}

// ─── Statistics ─────────────────────────────────────────────────────────────

export const STATS = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '5000+', label: 'Satisfied Customers' },
  { value: '500+', label: 'Authorized Dealers' },
  { value: '50+', label: 'Product Range' },
]

// ─── Product Categories & Items ─────────────────────────────────────────────

export interface ProductItem {
  name: string
  feature: string
  image: string
}

export interface ProductCategory {
  slug: string
  title: string
  subtitle: string
  description: string
  image: string
  items: ProductItem[]
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: 'inverters',
    title: 'Inverters',
    subtitle: 'Pure sine wave inverters for seamless power backup',
    description:
      'Our range of pure sine wave inverters delivers clean, stable power output suitable for all household and commercial appliances. Engineered with advanced microprocessor technology, these inverters ensure efficient power conversion with minimal energy loss.',
    image:
      'https://images.unsplash.com/photo-1713544123641-5328f51964e4?w=800&q=80',
    items: [
      {
        name: 'Home Inverter 850VA',
        feature: 'Pure Sine Wave',
        image:
          'https://images.unsplash.com/photo-1713544123641-5328f51964e4?w=400&q=80',
      },
      {
        name: 'Home Inverter 1050VA',
        feature: 'Digital Display',
        image:
          'https://images.unsplash.com/photo-1713544123641-5328f51964e4?w=400&q=80',
      },
      {
        name: 'Home Inverter 1500VA',
        feature: 'Heavy Duty',
        image:
          'https://images.unsplash.com/photo-1713544123641-5328f51964e4?w=400&q=80',
      },
      {
        name: 'Digital Sine Wave Inverter',
        feature: 'Smart Technology',
        image:
          'https://images.unsplash.com/photo-1713544123641-5328f51964e4?w=400&q=80',
      },
    ],
  },
  {
    slug: 'batteries',
    title: 'Batteries',
    subtitle: 'Long-lasting tubular batteries with superior performance',
    description:
      'Built with premium-grade materials and advanced tubular plate technology, our batteries deliver exceptional backup times and extended service life. Each unit undergoes rigorous quality testing to ensure consistent performance in demanding conditions.',
    image:
      'https://images.unsplash.com/photo-1592318348310-f31b61a931c8?w=800&q=80',
    items: [
      {
        name: 'Tubular Battery 150Ah',
        feature: '5 Year Warranty',
        image:
          'https://images.unsplash.com/photo-1592318348310-f31b61a931c8?w=400&q=80',
      },
      {
        name: 'Tubular Battery 180Ah',
        feature: 'Extra Long Life',
        image:
          'https://images.unsplash.com/photo-1592318348310-f31b61a931c8?w=400&q=80',
      },
      {
        name: 'Flat Plate Battery 100Ah',
        feature: 'Maintenance Free',
        image:
          'https://images.unsplash.com/photo-1592318348310-f31b61a931c8?w=400&q=80',
      },
      {
        name: 'Tall Tubular Battery 200Ah',
        feature: 'Premium Grade',
        image:
          'https://images.unsplash.com/photo-1592318348310-f31b61a931c8?w=400&q=80',
      },
    ],
  },
  {
    slug: 'ups-systems',
    title: 'UPS Systems',
    subtitle: 'Enterprise-grade uninterruptible power supply solutions',
    description:
      'Our UPS systems provide zero-interruption power protection for critical equipment. From compact home units to large-scale industrial solutions, every UPS is designed with double-conversion technology for the highest level of power conditioning.',
    image:
      'https://images.unsplash.com/photo-1759692071712-adc78a8516c8?w=800&q=80',
    items: [
      {
        name: 'Online UPS 1KVA',
        feature: 'Zero Transfer Time',
        image:
          'https://images.unsplash.com/photo-1759692071712-adc78a8516c8?w=400&q=80',
      },
      {
        name: 'Online UPS 3KVA',
        feature: 'LCD Display',
        image:
          'https://images.unsplash.com/photo-1759692071712-adc78a8516c8?w=400&q=80',
      },
      {
        name: 'Line Interactive UPS',
        feature: 'AVR Protection',
        image:
          'https://images.unsplash.com/photo-1759692071712-adc78a8516c8?w=400&q=80',
      },
      {
        name: 'Industrial UPS 10KVA',
        feature: '3 Phase',
        image:
          'https://images.unsplash.com/photo-1759692071712-adc78a8516c8?w=400&q=80',
      },
    ],
  },
  {
    slug: 'solar-panels',
    title: 'Solar Panels',
    subtitle: 'High-efficiency photovoltaic panels for maximum energy harvest',
    description:
      'Harness the full potential of solar energy with our premium photovoltaic panels. Manufactured with monocrystalline and polycrystalline cell technology, these panels deliver industry-leading efficiency ratings and come with comprehensive long-term warranties.',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    items: [
      {
        name: 'Mono PERC Panel 440W',
        feature: '22% Efficiency',
        image:
          'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80',
      },
      {
        name: 'Poly Solar Panel 330W',
        feature: '25 Year Warranty',
        image:
          'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80',
      },
      {
        name: 'Bifacial Panel 545W',
        feature: 'Dual Sided',
        image:
          'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80',
      },
      {
        name: 'Half Cut Panel 400W',
        feature: 'Low Light Performance',
        image:
          'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80',
      },
    ],
  },
  {
    slug: 'solar-inverters',
    title: 'Solar Inverters',
    subtitle: 'Smart inverters for optimal solar energy conversion',
    description:
      'Purpose-built for solar installations, our solar inverters maximize energy yield through advanced MPPT tracking algorithms. Available in on-grid, off-grid, and hybrid configurations to suit every installation requirement.',
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
    items: [
      {
        name: 'On Grid Inverter 3KW',
        feature: 'MPPT Technology',
        image:
          'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&q=80',
      },
      {
        name: 'Off Grid Inverter 5KW',
        feature: 'Battery Compatible',
        image:
          'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&q=80',
      },
      {
        name: 'Hybrid Inverter 10KW',
        feature: 'Smart Monitoring',
        image:
          'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&q=80',
      },
      {
        name: 'Micro Inverter 600W',
        feature: 'Panel Level',
        image:
          'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&q=80',
      },
    ],
  },
  {
    slug: 'lithium-batteries',
    title: 'Lithium Batteries',
    subtitle: 'Next-generation lithium storage for modern energy needs',
    description:
      'Our lithium iron phosphate (LiFePO4) batteries represent the future of energy storage. With over 6000 charge cycles, built-in battery management systems, and smart monitoring capabilities, these batteries deliver unmatched reliability and longevity.',
    image:
      'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=800&q=80',
    items: [
      {
        name: 'LiFePO4 48V 100Ah',
        feature: '6000+ Cycles',
        image:
          'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&q=80',
      },
      {
        name: 'Lithium Pack 24V 200Ah',
        feature: 'BMS Included',
        image:
          'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&q=80',
      },
      {
        name: 'Solar Lithium 48V 150Ah',
        feature: 'Smart App',
        image:
          'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&q=80',
      },
      {
        name: 'E-Rickshaw Battery',
        feature: 'Fast Charging',
        image:
          'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&q=80',
      },
    ],
  },
]

// ─── Services ───────────────────────────────────────────────────────────────

export interface ServiceItem {
  title: string
  description: string
  icon: string
}

export const SERVICES: ServiceItem[] = [
  {
    title: 'Installation Services',
    description:
      'Professional installation by certified technicians ensuring optimal performance and safety compliance at every site.',
    icon: 'wrench',
  },
  {
    title: 'Annual Maintenance',
    description:
      'Comprehensive maintenance contracts to keep your power systems running at peak efficiency with scheduled servicing.',
    icon: 'calendar',
  },
  {
    title: '24/7 Technical Support',
    description:
      'Round-the-clock customer support with quick response times and expert diagnostic assistance.',
    icon: 'headphones',
  },
  {
    title: 'Warranty Services',
    description:
      'Hassle-free warranty claims and replacements with genuine parts guarantee across our entire product range.',
    icon: 'shield',
  },
  {
    title: 'Site Survey & Assessment',
    description:
      'Free on-site assessment and customized power solutions based on your specific load requirements and infrastructure.',
    icon: 'clipboard',
  },
  {
    title: 'Dealer Training Programs',
    description:
      'Technical training for authorized dealers and technicians on product handling, installation, and maintenance.',
    icon: 'users',
  },
]

// ─── Certifications ─────────────────────────────────────────────────────────

export interface Certification {
  title: string
  description: string
  year: string
  image: string
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'ISO 9001:2015 Certified',
    description:
      'Quality Management System Certification ensuring highest standards in manufacturing processes and output.',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1715173679369-18006e84d6a8?w=400&q=80',
  },
  {
    title: 'BIS Certification',
    description:
      'Bureau of Indian Standards certified products meeting national quality benchmarks for power equipment.',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1657114162943-04988ff671d9?w=400&q=80',
  },
  {
    title: 'Excellence Award 2024',
    description:
      'Recognized for outstanding contribution to the power solutions industry and sustained product quality.',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1764874299025-d8b2251f307d?w=400&q=80',
  },
  {
    title: 'Authorized Dealer Network',
    description:
      'Pan-India certified dealer network with 500+ authorized partners ensuring wide product availability.',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?w=400&q=80',
  },
  {
    title: 'Top Manufacturer Award',
    description:
      'Awarded as one of the leading power equipment manufacturers in North India for consistent quality.',
    year: '2023',
    image:
      'https://images.unsplash.com/photo-1766722906733-609eebf3b63a?w=400&q=80',
  },
  {
    title: '15 Years of Excellence',
    description:
      'Celebrating over a decade and a half of delivering premium power solutions across the country.',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1761178334144-9715e83bf64b?w=400&q=80',
  },
]

// ─── Navigation ─────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Contact', path: '/contact' },
]
