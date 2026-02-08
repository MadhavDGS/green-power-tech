// ─── Company Information ────────────────────────────────────────────────────

export const COMPANY = {
  name: 'Satyajan Energy Solutions',
  legalName: 'Satyajan Energy Solutions Pvt. Ltd.',
  tagline: 'Power Your Future with Clean Solar Energy',
  description:
    'Satyajan Energy Solutions is an authorized channel partner providing reliable power backup and solar solutions. We offer a wide range of inverters, batteries, UPS systems, and solar solutions to ensure uninterrupted power for homes and businesses.',
  phone: '+91 8019179159',
  email: 'info@satyajan.com',
  serviceEmail: 'service@satyajan.com',
  whatsapp: '918019179159',
  address: 'Plot No. 47, Green Lands Colony, Karmanghat, LB Nagar, Hyderabad 500079',
  hours: 'Mon - Sat: 9:00 AM - 7:00 PM',
  established: 2011,
  natureOfBusiness: 'Authorized Channel Partner',
  mapUrl:
    'https://www.google.com/maps/place/Satyajan+Energy+Solutions+Pvt.Ltd./@17.3326358,78.5367308,15.91z',
  social: {
    instagram: 'https://www.instagram.com/satyajan.solutions/',
    linkedin: 'https://www.linkedin.com/company/satyajan-energy-solutions-pvt-ltd/',
    facebook: 'https://www.facebook.com/profile.php?id=61577768371371',
  },
  logo: 'https://satyajan.com/images/header/satyajan-logo.svg',
}

// ─── Statistics ─────────────────────────────────────────────────────────────

export const STATS = [
  { value: '1000+', label: 'Happy Customers' },
  { value: '25 Yrs', label: 'Warranty Coverage' },
  { value: '80%', label: 'Bill Savings' },
  { value: '500+', label: 'Delivery Locations' },
]

// ─── Product Categories & Items ─────────────────────────────────────────────

export interface ProductItem {
  name: string
  feature: string
  image: string
  link?: string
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
    slug: 'inverter-home-ups',
    title: 'Inverter / Home UPS',
    subtitle: 'Pure sine wave inverters with intelligent battery management',
    description:
      'Pure sine wave inverters with intelligent battery management for uninterrupted home power backup. Capacity range from 600VA to 2000VA, covering all household and small commercial requirements. Available in Energy Saver, Smart Hybrid, Heavy Duty, Luxe, iMerlyn, Super Power, and Elite series from Microtek.',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&q=80',
    items: [
      {
        name: 'Energy Saver UPS 1825 24V Pure Sine Wave 1625VA',
        feature: 'Pure Sine Wave | 24V',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FListing-image-00-1758525406125.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68d6325860f68365ef64bc66',
      },
      {
        name: 'Energy Saver NEW 1025 12V Pure Sine Wave 925VA',
        feature: '3-Year Warranty | Energy Saver',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F4-1757962887713.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68d63a23fd89c21c5eb32c00',
      },
      {
        name: 'Energy Saver NEW 825 12V Pure Sine Wave 715VA',
        feature: '3-Year Warranty | Low Consumption',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F4-1757097623050.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68d76cc643666d5333f48b55',
      },
      {
        name: 'Smart Hybrid UPS 1075 12V Pure Sine Wave 950VA',
        feature: 'Hybrid Technology | 12V',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FSmart-Hybrid-thumb-1721650346645.png&w=640&q=75',
        link: 'https://satyajan.com/products/68d63d68e0853bf8d8503216',
      },
      {
        name: 'Smart Hybrid UPS 875 12V Pure Sine Wave 725VA',
        feature: 'Compact Design | 12V',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FWhatsApp-Image-2025-05-10-at-12-1756847991675.jpeg&w=640&q=75',
        link: 'https://satyajan.com/products/68d65e71aec04d42620a88b6',
      },
      {
        name: 'Smart Hybrid UPS 1275 12V Pure Sine Wave 1125VA',
        feature: '2-Year Warranty | 900W',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FSmart-Hybrid-thumb-1721217490737.png&w=640&q=75',
        link: 'https://satyajan.com/products/68d663c057afc6a214e7634e',
      },
      {
        name: 'Smart Hybrid UPS 1875 24V Pure Sine Wave 1650VA',
        feature: 'High Capacity | 24V',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fsmart-hybrid--1754063395710.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68da5c31dad2e3fba7d30eff',
      },
      {
        name: 'Heavy Duty UPS 1750 vTURBO 12V Pure Sine Wave 1500VA',
        feature: 'Heavy Duty | Overload Protection',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FListing-Image-00-1757734971216.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68d667c29391c90320234d7a',
      },
      {
        name: 'Heavy Duty UPS 2350 vTURBO 24V Pure Sine Wave 2000VA',
        feature: 'Heavy Duty | 24V | 2000VA',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FHEAVYDUTY-VTURBO-FRONT-N-LOGO-final-copy-1754080100938.png&w=640&q=75',
        link: 'https://satyajan.com/products/68da2daaf61bf241a4326d42',
      },
      {
        name: 'Luxe NEW 1000 12V Pure Sine Wave 800VA',
        feature: 'Multi-Stage Charging',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F2-1757552786976.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68df5d91fffbee0048bef07d',
      },
      {
        name: 'Luxe NEW 1400 12V Pure Sine Wave 1100VA',
        feature: '2-Year Warranty | 825W',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F2-1757484576503.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68df65515994ba0090afb0dd',
      },
      {
        name: 'iMerlyn NEW 850 12V Pure Sine Wave 715VA',
        feature: '3-Year Warranty | Intelligent BMS',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FImerlyn-Front-Phase-2-PRODUCT-ONLY-copy-1754725661132.png&w=640&q=75',
        link: 'https://satyajan.com/products/68df6d092af8e0d4ab935e87',
      },
      {
        name: 'iMerlyn NEW 1250 12V Pure Sine Wave 1115VA',
        feature: 'Complete Safety Protection',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F3-1757966402172.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68df723f63bda6895f93811c',
      },
      {
        name: 'Super Power NEW 700 12V Pure Sine Wave 600VA',
        feature: 'All Battery Types | 550W',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FSP-NEW-1000-SW-PIC-1754743950837.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68d8cc3207227a7e0be88f96',
      },
      {
        name: 'Super Power UPS 1100 12V Pure Sine Wave 950VA',
        feature: 'Stable 230V Output',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FSuper-Power-Pure-Sinewave-1100-12V-SW-1-1721126790643.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/6904580a5e2ae8d8f13ed264',
      },
      {
        name: 'Elite UPS Inverter 1500 LCD 12V Pure Sine Wave',
        feature: 'LCD Display | Fast Charge',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fmicrotek-mtktv1k5s-ups-inverter-elite-1500-lcd-12v-1721386604837.png&w=640&q=75',
        link: 'https://satyajan.com/products/68f9c60f901822815a053ef2',
      },
    ],
  },
  {
    slug: 'tubular-battery',
    title: 'Tubular Battery',
    subtitle: 'Long-lasting inverter batteries from 130Ah to 250Ah',
    description:
      'Long-lasting tubular inverter batteries with capacities from 130Ah to 250Ah. Available in Jumbo Tubular and Tall Tubular configurations. All batteries feature low-maintenance design, water-level indicators, and extended warranty coverage from 48 to 60 months.',
    image: 'https://images.unsplash.com/photo-1592318348310-f31b61a931c8?w=800&q=80',
    items: [
      {
        name: 'Dura Long M1502424JT | 130Ah Jumbo Tubular',
        feature: '48-Month Warranty',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FM1502424JT-Battery-06-1746848507831.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68da4e920703d6378ef8a4a2',
      },
      {
        name: 'Dura Long M1502424TT | 150Ah Tall Tubular',
        feature: '48-Month Warranty',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F150TT-1748480661390.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68dcfd0152b94574be4ce06f',
      },
      {
        name: 'Dura Strong M1603624TT | 150Ah Tall Tubular',
        feature: '60-Month Warranty',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FIBAH8BF27ZACB5BC-0-1747219740987.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68da6042f5044953d9584346',
      },
      {
        name: 'Dura Strong M1703624TT | 170Ah Tall Tubular',
        feature: '60-Month Warranty | Low Maintenance',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2FM1703624JT-Battery-06-1749214624540.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68dccd7a7da05cb64026180f',
      },
      {
        name: 'Dura Strong M1803624TT | 180Ah Tall Tubular',
        feature: '60-Month Warranty',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F4-1746903310628.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68da68a4ba499445d4e774cd',
      },
      {
        name: 'Dura Strong M2003624TT | 200Ah Tall Tubular',
        feature: '60-Month Warranty',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F6-1748844695289.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68dcca47a938948beb6be129',
      },
      {
        name: 'Dura Strong M2503624TT | 250Ah Tall Tubular',
        feature: '60-Month Warranty | Highest Capacity',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F7-1748809995229.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68dcfa7ad941b231f7ab3671',
      },
    ],
  },
  {
    slug: 'online-ups',
    title: 'Online UPS',
    subtitle: 'True online double conversion UPS from 1KVA to 6KVA',
    description:
      'Wide range of Online UPS systems from 1KVA to 6KVA using true double conversion technology. Zero transfer time for critical equipment protection. Suitable for servers, data centers, medical equipment, and sensitive electronics. Available in E2, iMAXX, MAX LiFe, and MAX+ series.',
    image: 'https://images.unsplash.com/photo-1589276534126-adef63a95e05?w=800&q=80',
    items: [
      {
        name: 'Online UPS E2 Series 1KVA 24VDC-IB',
        feature: 'SNMP Card Support',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fonline-ups-e-series-1kva-24vdc-ib-3-1720443145490.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68e35eb04c9207b29b3c46bd',
      },
      {
        name: 'Online UPS 5.5KVA iMAXX Series 1PH:1PH 192V',
        feature: 'CVCF Operation | EMI Filter',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fon-line-ups-55kva-1ph-1ph-192v-imaxx-series-2-1720500208772.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68e363f1c2cd3850595a5bbd',
      },
      {
        name: 'Online UPS MAX LiFe 5KVA 1PH:1PH 48V',
        feature: 'Cold Start | 60A Charger',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fonline-ups-max-life-5kva-1ph1ph-48v-2-1720837349693.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68e36a5a2fb02bfaca57d385',
      },
      {
        name: 'Online UPS 6KVA MAX+ 1PH:1PH 192V',
        feature: 'Wide Input Range 110-300V',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fon-line-ups-6kva-1ph1ph-192v-max-2-1720217535991.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68e382a76cd476b4f8a2197d',
      },
      {
        name: 'Online UPS 2KVA MAX+ 1PH:1PH 72V-IB',
        feature: 'Generator Compatible | LCD',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fon-line-ups-2kva-1ph1ph-72v-ib-max-2-1720670822821.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68e3994c3095179f54cd3ed8',
      },
      {
        name: 'Online UPS 3KVA MAX+ 1PH:1PH 72V',
        feature: 'Indian Power Conditions',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2Fon-line-ups-3kva-1ph1ph-72v-max-2-1720395528723.jpg&w=640&q=75',
        link: 'https://satyajan.com/products/68e3aa50dce0e37cacb5952f',
      },
    ],
  },
  {
    slug: 'solar-solutions',
    title: 'Solar Solutions',
    subtitle: 'High-efficiency solar panels with 25+ year warranty',
    description:
      'Complete on-grid and off-grid solar solutions for residential and commercial installations. High-efficiency panels with 25+ year warranty. We provide government subsidy assistance, net metering support, and end-to-end project execution including site assessment and installation.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    items: [
      {
        name: '550 Watt / 24V Non-DCR Bifacial Solar Panel',
        feature: 'Bifacial | High Efficiency',
        image: 'https://www.microtek.in/_next/image?url=https%3A%2F%2Fcms.microtek.in%2Fupload%2Fproduct%2F535-Watt-24V-DCR-Bi-Facial-1721983160969.png&w=640&q=75',
        link: 'https://satyajan.com/products/68e4b33bb470fc9d7c7957e8',
      },
      {
        name: 'On-Grid Solar System 3KW',
        feature: 'Net Metering | Subsidy Eligible',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=640&q=80',
      },
      {
        name: 'Off-Grid Solar System 5KW',
        feature: 'Battery Backup | Independent',
        image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=640&q=80',
      },
      {
        name: 'Hybrid Solar Inverter System',
        feature: 'Grid + Battery | Smart Monitoring',
        image: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=640&q=80',
      },
    ],
  },
  {
    slug: 'lithium-batteries',
    title: 'Lithium Batteries',
    subtitle: 'Advanced lithium-ion batteries with 10+ years lifespan',
    description:
      'Advanced lithium-ion batteries with longer life, faster charging, and maintenance-free operation. 50% lighter and more compact than traditional lead-acid batteries. Built-in Battery Management System (BMS) for safety and performance optimization. 3000+ charge cycles for reliable long-term storage.',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80',
    items: [
      {
        name: 'Lithium LifePO4 48V 100Ah',
        feature: '3000+ Cycles | BMS',
        image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=640&q=80',
      },
      {
        name: 'Lithium Solar Storage 24V 200Ah',
        feature: '10+ Years Lifespan',
        image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=640&q=80',
      },
      {
        name: 'Lithium Home Battery 48V 150Ah',
        feature: 'Fast Charging | Compact',
        image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=640&q=80',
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
    title: 'Solar Energy Solutions',
    description:
      'Complete solar installation services including site assessment, system design, panel mounting, inverter setup, and net metering. Government subsidy assistance available.',
    icon: 'sun',
  },
  {
    title: 'Power Backup & UPS',
    description:
      'Supply and installation of inverters, home UPS, and online UPS systems. Load calculation and system sizing to match your exact requirements.',
    icon: 'zap',
  },
  {
    title: 'Battery Solutions',
    description:
      'Tubular and lithium battery supply with old battery exchange. Battery health check-ups and replacement services with manufacturer warranty.',
    icon: 'battery',
  },
  {
    title: 'Technical Support & After-Sales',
    description:
      'Dedicated support team for installation queries, maintenance, and troubleshooting. Quick response times with certified service engineers.',
    icon: 'headphones',
  },
  {
    title: 'Dealer Partnership Program',
    description:
      'Become an authorized dealer. Exclusive territory rights, product training, marketing support, and competitive margins for business growth.',
    icon: 'handshake',
  },
  {
    title: 'AMC & Maintenance',
    description:
      'Annual maintenance contracts for solar systems, UPS installations, and battery banks. Scheduled servicing to keep systems running at peak performance.',
    icon: 'wrench',
  },
]

// ─── Why Choose Us Points ───────────────────────────────────────────────────

export interface WhyChoosePoint {
  title: string
  description: string
  icon: string
}

export const WHY_CHOOSE_US: WhyChoosePoint[] = [
  {
    title: 'Authorized Channel Partner',
    description:
      'Official partner ensuring genuine products with full manufacturer warranty and support.',
    icon: 'badge',
  },
  {
    title: '15+ Years of Experience',
    description:
      'Proven track record of delivering reliable power solutions across India with expert technical team.',
    icon: 'calendar',
  },
  {
    title: '24/7 Customer Support',
    description:
      'Dedicated support team available round the clock for installation, maintenance, and troubleshooting.',
    icon: 'headphones',
  },
  {
    title: 'Best Price Guarantee',
    description:
      'Competitive pricing with flexible payment options and special discounts for bulk orders.',
    icon: 'tag',
  },
  {
    title: 'Pan-India Delivery',
    description:
      'Fast and reliable delivery to 500+ locations with professional installation services.',
    icon: 'truck',
  },
  {
    title: 'Free Installation & Training',
    description:
      'Complimentary installation by certified technicians with comprehensive product training.',
    icon: 'tool',
  },
]

// ─── Testimonials ───────────────────────────────────────────────────────────

export interface Testimonial {
  name: string
  text: string
  rating: number
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rajesh Kumar',
    text: 'Switching to solar was the best decision we ever made. The installation was smooth, and we have seen our electricity bills drop by 80%. The battery backup gives us peace of mind during power outages.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    text: 'Our solar panel installation was flawless. We are now generating our own clean energy and the battery system stores excess power for nighttime use. The savings are incredible and customer service was exceptional.',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    text: 'Being a Satyajan dealer has transformed my business. The product quality is outstanding, margins are good, and the company support is excellent. My customers are extremely satisfied with the products.',
    rating: 5,
  },
]

// ─── FAQ ────────────────────────────────────────────────────────────────────

export interface FAQItem {
  question: string
  answer: string
}

export const FAQS: FAQItem[] = [
  {
    question: 'What services does Satyajan Energy Solutions offer?',
    answer:
      'We provide solar panel installations, inverter & UPS solutions, battery supply & replacement, online UPS for commercial use, and after-sales technical support. We handle everything from site assessment to installation and maintenance.',
  },
  {
    question: 'How much can I save on electricity bills with solar?',
    answer:
      'Most of our residential customers see a reduction of 60-80% on their electricity bills after installing solar panels. Exact savings depend on your current consumption, roof area, and system size.',
  },
  {
    question: 'What is the difference between normal UPS and Online UPS?',
    answer:
      'A normal UPS (offline/line-interactive) has a small transfer time when switching from mains to battery. An Online UPS provides zero transfer time with continuous double-conversion, making it suitable for sensitive equipment like servers and medical devices.',
  },
  {
    question: 'Do you provide installation services?',
    answer:
      'Yes, all our products come with free professional installation by certified technicians. We also provide post-installation training on system operation and basic maintenance.',
  },
]

// ─── Navigation ─────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Why Choose Us', path: '/why-choose-us' },
  { label: 'Contact', path: '/contact' },
]
