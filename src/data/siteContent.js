export const siteContent = {
  company: {
    name: "IRONEX STEEL AND INFRA LLP",
    shortName: "Ironex",
    tagline: "Building Strength. Delivering Trust.",
    description: "An integrated industrial B2B leader in heavy manufacturing, on-site industrial services, and sustainable metal scrap recycling.",
    foundingYear: 2018,
    founder: "Mr. Rajeev Singhal & Partners",
    contact: {
      phone: "+91 98200 12345",
      alternatePhone: "+91 22 2789 0000",
      email: "info@ironexsteel.com",
      salesEmail: "sales@ironexsteel.com",
      whatsapp: "+919820012345",
    },
    addresses: {
      office: "Unit 504, 5th Floor, Platinum Techno Park, Sector 30A, Vashi, Navi Mumbai, Maharashtra 400703",
      yard: "Plot No. 12-A, MIDC Industrial Area, Taloja, Navi Mumbai, Maharashtra 410208",
    },
    googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.503463665243!2d73.1098653!3d19.0416174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c21344444445%3A0x1234567890abcdef!2sTaloja%20MIDC%2C%20Navi%20Mumbai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },

  navigation: [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Manufacturing", path: "/manufacturing" },
    { name: "Industrial Services", path: "/services" },
    { name: "Scrap Trading", path: "/scrap-trading" },
    { name: "Contact Us", path: "/contact" },
  ],

  stats: [
    { value: 8, suffix: "+", label: "Years of Excellence" },
    { value: 250, suffix: "+", label: "Projects Delivered" },
    { value: 15, suffix: "K+", label: "Tons Metal Recycled" },
    { value: 95, suffix: "%", label: "Client Retention" },
  ],

  certifications: [
    { name: "ISO 9001:2015", detail: "Quality Management System" },
    { name: "ISO 14001:2015", detail: "Environmental Management System" },
    { name: "ISO 45001:2018", detail: "Occupational Health & Safety" },
    { name: "NSIC Registered", detail: "Govt. of India Enterprise" },
    { name: "MSME Certified", detail: "Micro, Small & Medium Enterprises" },
  ],

  verticals: [
    {
      id: "manufacturing",
      title: "Manufacturing & Heavy Fabrication",
      description: "State-of-the-art engineering for standard and customized cargo containers, specialized SCADA portable cabins, reefer containers, and modular bunker houses built for extreme industrial terrains.",
      icon: "Factory",
      link: "/manufacturing",
    },
    {
      id: "services",
      title: "Industrial & Demolition Services",
      description: "End-to-end support for heavy industries, including specialized port/jetty cleaning, high-pressure vessel and oil rig degreasing, systematic structural demolition, and heavy crane/forklift rentals.",
      icon: "Wrench",
      link: "/services",
    },
    {
      id: "scrap",
      title: "Ferrous & Non-Ferrous Scrap Trading",
      description: "One of India's most trusted trading units dealing in heavy industrial, refinery, oil rig, textile, and plant dismantling scrap, operating with full government environmental compliance.",
      icon: "RefreshCw",
      link: "/scrap-trading",
    },
  ],

  clients: [
    "Reliance Industries",
    "Tata Steel",
    "Larsen & Toubro",
    "ONGC",
    "JSW Steel",
    "Adani Ports",
    "Indian Oil",
    "BPCL",
  ],

  values: [
    { title: "Excellence", desc: "Setting benchmarks in heavy engineering and fabrication accuracy." },
    { title: "Safety First", desc: "Zero-compromise protocols during complex demolition and heavy crane leasing operations." },
    { title: "Sustainability", desc: "Promoting circular economy through ethical metal scrap sorting and recycling." },
    { title: "Integrity", desc: "Transparent dealings with government tenders and leading B2B corporate houses." },
    { title: "Client Focus", desc: "Delivering cost-effective, custom-engineered cargo container and space solutions." },
  ],

  products: [
    {
      id: "cargo-containers",
      name: "Industrial Cargo Containers",
      category: "Containers",
      description: "Heavy-gauge steel standard ISO cargo containers for shipping and storage, coated with marine-grade anti-corrosive paint.",
      image: "cargo_containers",
    },
    {
      id: "reefer-containers",
      name: "Refrigerated (Reefer) Containers",
      category: "Containers",
      description: "Insulated cargo units fitted with advanced thermal systems for safe transit of temperature-sensitive items.",
      image: "reefer_containers",
    },
    {
      id: "portable-cabins",
      name: "Custom SCADA & Site Cabins",
      category: "Cabins",
      description: "Fully-insulated, plug-and-play modular offices and control rooms designed for on-site managers.",
      image: "portable_cabins",
    },
    {
      id: "bunker-houses",
      name: "Industrial Bunker Houses",
      category: "Cabins",
      description: "Heavy-duty living quarters and office accommodations designed to withstand extreme oil-rig and mining climates.",
      image: "bunker_houses",
    },
    {
      id: "cargo-baskets",
      name: "Offshore Cargo Baskets",
      category: "Specialized",
      description: "Certified offshore container baskets constructed for secure storage and rig transport under DNV 2.7-1 standards.",
      image: "cargo_baskets",
    },
  ],

  services: [
    {
      id: "waste-removal",
      name: "Removal of Industrial Waste",
      desc: "Authorized transport and eco-friendly disposal of industrial scraps and hazardous factory residue.",
      icon: "Trash2",
    },
    {
      id: "vessel-cleaning",
      name: "Cleaning of Vessels",
      desc: "High-pressure hydro-blasting and chemical cleaning of industrial tanks, chemical reactors, and storage containers.",
      icon: "ShieldAlert",
    },
    {
      id: "rig-cleaning",
      name: "Cleaning of Oil Rigs",
      desc: "Offshore maintenance, rust scale removal, and degreasing operations for active oil rigs and drilling platforms.",
      icon: "Layers",
    },
    {
      id: "port-jetty-cleaning",
      name: "Cleaning of Ports & Jetties",
      desc: "Marine maintenance clearing mud accumulation, salt corrosion, and marine growth from harbor installations.",
      icon: "Anchor",
    },
    {
      id: "structural-demolition",
      name: "Structural Demolition",
      desc: "Controlled engineering dismantling of old plants, industrial chimneys, high-rise concrete structures, and warehouses.",
      icon: "Activity",
    },
    {
      id: "crane-leasing",
      name: "Leasing of Cranes & Forklifts",
      desc: "Flexible short and long term hire of heavy lifting equipment ranging from 10 tons to 250 tons capacity.",
      icon: "Truck",
    },
  ],

  scrapCategories: [
    {
      title: "Oil Rig & Refinery Scrap",
      desc: "Heavy structural steel, pipes, valves, drilling rigs components, and specialized high-nickel alloy scrap materials.",
      image: "rig_scrap",
    },
    {
      title: "Old Machinery & Vehicle Scrap",
      desc: "Retired excavators, boilers, chemical turbines, storage tanks, and transportation fleets processed for smelting.",
      image: "machinery_scrap",
    },
    {
      title: "Power Plant Dismantling Scrap",
      desc: "Turbines, electric generators, heavy copper busbars, steel framing, boiler plates, and cooling tower scrap.",
      image: "plant_scrap",
    },
    {
      title: "Textile & Chemical Industry Scrap",
      desc: "High-grade stainless steel reactors, chemical storage tanks, spinning machinery parts, and industrial cables.",
      image: "textile_scrap",
    },
  ]
};
