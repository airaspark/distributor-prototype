import { Product, Brand, TimelineEvent, Industry, Feature, Testimonial } from './types';

export const SYSTEM_STATS = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '1,500+', label: 'Products Stocked' },
  { value: '12k+', label: 'Happy Corporate Clients' },
  { value: '45k+', label: 'Orders Delivered' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Sentry-V5 Industrial IoT Gateway',
    category: 'Automation & IoT',
    sku: 'APX-IoT-S500',
    description: 'Enterprise-grade edge computing gateway designed for real-time sensor processing, predictive maintenance telemetry, and secure cloud uplink integration.',
    features: [
      'Multi-protocol support (Modbus, OPC UA, MQTT)',
      'Fanless rugged aluminum enclosure with IP67 rating',
      'Hardware-accelerated edge AI processing',
      'Dual SIM 5G & ultra-secure VPN tunneling fallback'
    ],
    specs: {
      'Processor': 'Quad-core Arm Cortex-A72 @ 1.5GHz',
      'Storage': '32GB Industrial eMMC',
      'Voltage': '9-36V DC Redundant Inputs',
      'Temp Range': '-40°C to +85°C Operating Limit'
    },
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600',
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  {
    id: 'prod-2',
    name: 'OmniFlow Pro Pneumatic Valve',
    category: 'Hydraulics & Pneumatics',
    sku: 'APX-PNU-O920',
    description: 'Precision proportional manifold solenoid valves engineered for exact gas and liquid regulation in automated sterile industrial environments.',
    features: [
      'Zero-leakage seat-seal configuration',
      'Dynamic rapid-response electromagnetic coil',
      'Chemical-resistant Viton diaphragms',
      'Integrated status indicator LEDs'
    ],
    specs: {
      'Flow Rate': 'Up to 2400 Nl/min',
      'Max Pressure': '16 Bar / 232 PSI',
      'Interface': 'EtherNet/IP & IO-Link Interface',
      'Media': 'Compressed Air, Inert Gases, Neutral Liquids'
    },
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600',
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  {
    id: 'prod-3',
    name: 'DuraPhase 400V Servo Motor',
    category: 'Electrical & Power Systems',
    sku: 'APX-MOT-DP40',
    description: 'High-torque AC brushless servo motor optimized for continuous high-precision operations in modern robotic assemblies and CNC machining centers.',
    features: [
      'High-resolution absolute optical encoder (24-bit)',
      'Advanced thermal-overload core protection sensors',
      'Rare-earth neodymium permanent magnets',
      'Low inertia rotor for fast dynamic responses'
    ],
    specs: {
      'Power Output': '4.5 kW / 6.0 HP',
      'Rated Torque': '14.3 Nm at 3000 RPM',
      'Encoder': '24-bit Absolute Encoder (16,777,216 ppr)',
      'Protection': 'IP65 Rated Housing (IP67 Optional)'
    },
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600',
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  {
    id: 'prod-4',
    name: 'OptiShield Circuit Protection Module',
    category: 'Electrical & Power Systems',
    sku: 'APX-ELC-OS80',
    description: 'Multi-pole smart modular circuit protection hub offering microsecond isolation speed and full digital current-load diagnostics reporting.',
    features: [
      'Microsecond fault arc detection technology',
      'Digital load monitoring with Modbus TCP protocol',
      'Tool-free DIN-rail mounting dynamic system',
      'Eco-friendly low self-power dissipation architecture'
    ],
    specs: {
      'Poles': '4-Pole Configuration',
      'Current Rating': '10A to 80A Configurable Range',
      'Interrupt Capacity': '100 kA at 480V AC',
      'Standards': 'UL 489, IEC 60947-2 Certified'
    },
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=600',
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  {
    id: 'prod-5',
    name: 'HydroMax HD Gear Pump',
    category: 'Hydraulics & Pneumatics',
    sku: 'APX-HYD-HM15',
    description: 'Heavy-duty external gear pump built for extreme high-pressure hydraulic circuits, high volumetric efficiency, and exceptional durability.',
    features: [
      'Pressure-balanced side plate design',
      'Precision machined steel gears for low acoustic footprint',
      'Dual-lip shaft seal for secure oil containment',
      'Flexible SAE split-flange hydraulic connections'
    ],
    specs: {
      'Displacement': '36.5 cc/rev',
      'Max continuous pressure': '280 Bar / 4060 PSI',
      'Speed Range': '500 - 3200 RPM',
      'Efficiency': '97% Volumetric Efficiency'
    },
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600',
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  {
    id: 'prod-6',
    name: 'NexusFlow Smart Heat Exchanger',
    category: 'Industrial Hardware',
    sku: 'APX-HEX-NF45',
    description: 'Counter-flow welded plate heat exchanger outfitted with wireless digital thermal sensors for optimal thermodynamic transfers.',
    features: [
      'High-grade AISI 316L stainless steel plates',
      'Integrated ultrasonic flow sensors',
      'Corrugated chevron matrix for turbulent heat transfers',
      'Built-in smart scale and fouling alarms'
    ],
    specs: {
      'Heat Transfer Area': '4.8 m² Capacity',
      'Design Pressure': '30 Bar Design limit',
      'Temp Range': '-100°C to +220°C',
      'Connections': 'DN50 Threaded / Flanged Adaptors'
    },
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600',
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  }
];

export const BRANDS: Brand[] = [
  {
    id: 'brand-1',
    name: 'Siemens Industrial',
    logoUrl: 'SIEMENS',
    description: 'Global titan in smart automation, electrification systems, and intelligent digital twin software solutions.',
    featuredProductIds: ['prod-1', 'prod-3']
  },
  {
    id: 'brand-2',
    name: 'Schneider Electric',
    logoUrl: 'SCHNEIDER',
    description: 'Leading provider of energy management architecture, green grid components, and critical infrastructure shields.',
    featuredProductIds: ['prod-4']
  },
  {
    id: 'brand-3',
    name: 'Festo Pneumatics',
    logoUrl: 'FESTO',
    description: 'Pioneers in high-precision pneumatic drives, electric linear motion cylinders, and process valve setups.',
    featuredProductIds: ['prod-2']
  },
  {
    id: 'brand-4',
    name: 'Bosch Rexroth',
    logoUrl: 'REXROTH',
    description: 'Premiere hydraulic power units, mobile electronics systems, and rugged heavy-duty drive components.',
    featuredProductIds: ['prod-5']
  },
  {
    id: 'brand-5',
    name: 'ABB Robotics',
    logoUrl: 'ABB',
    description: 'Pioneering developer of multi-axis robotic arms, digital variable frequency drives, and grid converters.',
    featuredProductIds: []
  },
  {
    id: 'brand-6',
    name: 'SMC Automation',
    logoUrl: 'SMC',
    description: 'World-renowned developer of state-of-the-art directional control valves and high-flow air filters.',
    featuredProductIds: []
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'ind-retail',
    name: 'Retail & Consumer Goods',
    description: 'Enabling massive multi-node distribution systems, automated warehousing, inventory pipelines, and fast order fulfillment workflows.',
    iconName: 'ShoppingBag',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ind-wholesale',
    name: 'Wholesale & B2B Supply',
    description: 'Connecting manufacturers with bulk suppliers, managing bulk pallet transport tracking, and automated wholesale ordering systems.',
    iconName: 'Building',
    imageUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ind-mfg',
    name: 'Advanced Manufacturing',
    description: 'Providing precision parts, motion systems, and automation logic to assembly plants, heavy industries, and CNC lines.',
    iconName: 'Cpu',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ind-health',
    name: 'Healthcare & Biotech',
    description: 'Distributing certified clinical equipment, clean pneumatic valves, surgical fluid mechanics, and specialized sensor controllers.',
    iconName: 'Activity',
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ind-edu',
    name: 'Educational Facilities',
    description: 'Supplying bulk electrical training boards, mechanical learning tools, and secure campus-wide IoT server gateways.',
    iconName: 'GraduationCap',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ind-const',
    name: 'Construction & Civil',
    description: 'Delivering structural components, industrial safety isolators, dynamic heavy pumps, and extreme heat exchangers to worksites.',
    iconName: 'Hammer',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'feat-1',
    title: 'Fast-Track Global Delivery',
    description: 'With 14 state-of-the-art hubs across Europe and North America, we guarantee same-day dispatch and trackable air freight timelines.',
    iconName: 'Truck'
  },
  {
    id: 'feat-2',
    title: '100% Original Products',
    description: 'As a direct authorized partner, we provide complete manufacturer warranties, inspection certificates, and tracking for all series.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'feat-3',
    title: 'Highly Trusted Distributor',
    description: 'Over 25 years of audited performance standards. Accredited with ISO 9001:2015, AS9100D aerospace quality, and regional licenses.',
    iconName: 'Award'
  },
  {
    id: 'feat-4',
    title: '24/7 Expert Engineering Support',
    description: 'We do not just ship boxes. Our team of certified field engineers supports system design, specifications lookup, and urgent field replacement.',
    iconName: 'Headphones'
  },
  {
    id: 'feat-5',
    title: 'Enterprise Wholesale Pricing',
    description: 'Optimize your supply budget with volume-tiered price brackets, customized contract manufacturing credits, and rolling net-payment terms.',
    iconName: 'TrendingUp'
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2001',
    title: 'Foundational Operations',
    description: 'Established Apex as a regional mechanical components supplier with a single 15,000 sq ft warehouse facility.'
  },
  {
    year: '2008',
    title: 'Automation Expansion',
    description: 'Acquired state-level distribution rights for Siemens and Bosch Rexroth, establishing our Dedicated Automation Division.'
  },
  {
    year: '2015',
    title: 'Going Digital-First',
    description: 'Launched a custom enterprise inventory tracking hub connected with SAP NetWeaver, streamlining B2B bulk orders.'
  },
  {
    year: '2020',
    title: 'Global Logistics Hubs',
    description: 'Opened flagship smart distribution supercenters in Frankfurt and Chicago, achieving real-time transit handoffs.'
  },
  {
    year: '2026',
    title: 'Smart Automation Future',
    description: 'Operating as a Fortune-rated partner across 45 countries, managing fully digital carbon-neutral storage warehouses.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Marcus Vance',
    role: 'Vice President of Global Sourcing',
    company: 'NexTech Manufacturing Solutions',
    review: 'Apex has redefined what we expect from a distributor. In an industry where lead times fluctuate constantly, Apex delivers 99.4% on-time consistency. Their technical support team actively helped us refine our OPC-UA router profiles.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Helena Lindqvist',
    role: 'Director of Clinical Engineering',
    company: 'Svea Health Systems Group',
    review: 'Our sterile manufacturing units rely heavily on quick proportional manifolds. Apex not only stocks high-spec Viton Festo lines, but also provided customized batch tracking certificates for medical-grade compliance.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Raymond Chen',
    role: 'Chief Infrastructure Architect',
    company: 'MetroRail Grid Systems',
    review: 'Replacing high-load circuit isolators requires extreme fast-tracking. Apex provided same-day courier dispatch for UL-certified 80A parts, averting an critical outage. Their net payment custom structures fit our audit cycles perfectly.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    rating: 5
  }
];
