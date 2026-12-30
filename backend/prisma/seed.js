const bcrypt = require('bcryptjs');
const prisma = require('../src/config/prisma');
const env = require('../src/config/env');

const SERVICES = [
  {
    slug: 'epc-turnkey-projects',
    title: 'EPC & Turnkey Project Execution',
    shortTitle: 'EPC Projects',
    category: 'EPC',
    iconName: 'Compass',
    imageUrl: '/images/projects/komenda-process-hall.jpg',
    displayOrder: 1,
    summary:
      'Concept-to-commissioning EPC execution backed by ISO 9001:2015 quality systems, feasibility studies, financial closure, and global consortium partners.',
    description:
      'For 50 years since 1975, SEFTECH India Pvt. Ltd. has delivered turnkey Engineering, Procurement, and Construction (EPC) projects across India, Africa, and Indian Ocean markets. International mandates are frequently structured under EXIM Bank of India soft financing and Government-to-Government (G2G) protocols.',
    highlights: [
      'Feasibility studies, site & technology selection, and EIA',
      'Techno-economic surveys & financial closure support',
      'ISO 9001:2015 integrated project management & safety protocols',
      'Turnkey erection, commissioning & comprehensive O&M handover',
      'SME & industrial sector development consulting & turnkey support',
    ],
  },
  {
    slug: 'power-and-renewable-energy',
    title: 'Power Generation, T&D & Solar Energy',
    shortTitle: 'Power, T&D & Solar',
    category: 'POWER',
    iconName: 'Zap',
    imageUrl: '/images/sectors/power-solar.jpg',
    displayOrder: 2,
    summary:
      'Ground-mounted & rooftop solar up to 25 MW (SCADA/O&M), diesel/HFO plants up to 120 MW, AIS substations (400 kV–11 kV), and 220 kV–30 kV transmission lines.',
    description:
      'SEFTECH delivers end-to-end energy generation and grid infrastructure—from utility-scale ground-mounted and government rooftop solar plants (up to 25 MW) with SCADA remote monitoring to Diesel & HFO power plants (up to 120 MW), Hydro Power projects (up to 350 MW), AIS substations (400 kV to 11 kV), and transmission lines (220 kV to 30 kV).',
    highlights: [
      'Solar PV (ground-mounted & rooftop) up to 25 MW with SCADA & O&M',
      'Diesel & Heavy Fuel Oil (HFO) power generation up to 120 MW',
      'Hydro power engineering & execution up to 350 MW with associates',
      'AIS substations (400 kV to 11 kV) with remote SCADA monitoring',
      'Transmission lines (220 kV to 30 kV) & rural electrification',
    ],
  },
  {
    slug: 'sugar-and-industrial-plants',
    title: 'Sugar & Cement Plant Setup',
    shortTitle: 'Sugar & Cement Plants',
    category: 'INDUSTRIAL_PLANT',
    iconName: 'Factory',
    imageUrl: '/images/sectors/industrial-sugar.jpg',
    displayOrder: 3,
    summary:
      'Turnkey Greenfield & Brownfield sugar mills (1,250 TCD to 10,000+ TCD) with bagasse cogeneration, and rotary kiln cement plants (300–1,250 TPD).',
    description:
      'SEFTECH designs, supplies, erects, and commissions modern Greenfield and Brownfield sugar plants from 1,250 TCD to 10,000 TCD and beyond with bagasse cogeneration, as well as rotary kiln cement plants from 300 TPD to 1,250 TPD equipped with modern pollution control systems and multi-fuel flexibility (coal, oil, gas, or hybrid).',
    highlights: [
      'Greenfield & Brownfield sugar plants (1,250 TCD to 10,000+ TCD)',
      'Integrated bagasse cogeneration for efficient steam & power',
      'Turnkey cement plants (300 TPD to 1,250 TPD) for OPC, Fly Ash & Slag cement',
      'Pollution control systems for kilns, raw mills, coal mills & coolers',
    ],
  },
  {
    slug: 'infrastructure-and-railways',
    title: 'Railways, Heavy Engineering & Infrastructure',
    shortTitle: 'Railways & Infrastructure',
    category: 'INFRASTRUCTURE',
    iconName: 'Building2',
    imageUrl: '/images/sectors/infrastructure.jpg',
    displayOrder: 4,
    summary:
      'Railway loco sheds, Amrit Bharat FOBs, coaching sick lines, EOT cranes (65/25/15 MT), institutional G+3 buildings, and educational campuses.',
    description:
      'SEFTECH executes complex railway and public infrastructure mandates—including diesel loco sheds (such as VSKP Diesel Loco Shed), LHB coach POH workshop expansions, Amrit Bharat Station Scheme FOBs, 2×250 kVA & 2×1000 kVA substations, 65 MT/25 MT/15 MT EOT cranes, and RCC institutional buildings.',
    highlights: [
      'Loco sheds, underground PITs, RCC culverts & PWay track works',
      'FOB foundations & structural steel erection (Amrit Bharat Scheme)',
      'EOT cranes (65 MT, 25 MT, 15 MT), compressors & synchronized lifting jacks',
      'G+3 institutional buildings, polytechnic blocks & MEP civil works',
    ],
  },
  {
    slug: 'agriculture-and-agro-processing',
    title: 'Agriculture & Food Processing',
    shortTitle: 'Agriculture & Food',
    category: 'AGRICULTURE',
    iconName: 'Sprout',
    imageUrl: '/images/sectors/agriculture.jpg',
    displayOrder: 5,
    summary:
      'Mechanized farming & nurseries, mango juice (1,000 kg/hr) & tomato paste (500 kg/hr) plants, turmeric oil/powder plants, and TMR feed factories.',
    description:
      'Delivering end-to-end agro-industrial value chains: mechanized sugarcane farming pilots (50 hectares in Komenda, Ghana), fruit processing lines in Guinea-Bissau (1,000 kg/hr mango juice & 500 kg/hr tomato paste), turmeric oil extraction (3 MT/day) and turmeric powder (2.4 MT/day) facilities, and automated TMR feed plants.',
    highlights: [
      'Mango juice (1,000 kg/hr) & tomato paste (500 kg/hr) processing lines',
      'Turmeric oil extraction (3 MT/day) & turmeric powder (2.4 MT/day) plants',
      'Automated TMR cattle feed factories (25,000–50,000 MT/yr)',
      'Mechanized sugarcane nurseries, tractors, harvesters & irrigation',
    ],
  },
  {
    slug: 'chemicals-petrochemicals-and-mining',
    title: 'Terminals, Tankages, Petrochemicals & Mining',
    shortTitle: 'Tankages & Mining',
    category: 'CHEMICALS_MINING',
    iconName: 'FlaskConical',
    imageUrl: '/images/sectors/chemicals-tankages.jpg',
    displayOrder: 6,
    summary:
      'Turnkey LPG storage & handling terminals, large-scale oil terminals, IOCL lube tankage packages, PMB plants, and mining projects.',
    description:
      'SEFTECH engineers and constructs LPG storage and handling terminals as well as large-scale oil terminals—recognized by Bridge and Roof Co. (India) Ltd. for achieving the highest turnover in South Zone for FY 2023-24 on the IOCL Lube Oil Project, Chennai—alongside PMB and mining investments.',
    highlights: [
      'LPG storage & handling terminals and large-scale oil terminals',
      'Design, fabrication, erection, calibration & testing of storage tanks',
      'Polymer Modified Bitumen (PMB) plant investment initiatives',
      'Process plant, chemical, petrochemical & fertiliser installations',
      'Limestone & potash mining equipment and concession development',
    ],
  },
];

const PROJECTS = [
  {
    slug: 'komenda-sugar-factory-ghana',
    title: 'Komenda Sugar Factory (1250 TCD & 3 MW Co-Generation)',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Ministry of Trade & Industry, Govt. of Ghana',
    location: 'Komenda, KEEA District, Central Region',
    country: 'Republic of Ghana',
    capacity: '1250 TCD + 3 MW Co-Generation',
    financing: 'Government-to-Government / EXIM Bank Protocol',
    featured: true,
    coverImage: '/images/projects/komenda-sugar-factory-ghana/07-page_7_img_1.jpg',
    displayOrder: 1,
    summary:
      'Turnkey design, engineering, procurement, erection, and commissioning of a 1250 TCD sulphurless white sugar plant with a 3 MW bagasse co-generation unit and complete civil infrastructure.',
    scope: [
      'Design, engineering, procurement & supply of machinery and equipment',
      'Installation, erection & commissioning of 1250 TCD sulphurless white sugar plant',
      '3 MW bagasse co-generation power plant',
      'Civil construction of administrative blocks, residential blocks, laboratory & storage',
      'Internal roads, electrification, plumbing & drainage works',
    ],
    images: [
      { imageUrl: '/images/projects/komenda-sugar-factory-ghana/07-page_7_img_1.jpg', caption: 'Komenda Sugar Factory & 3 MW Co-Generation Exterior — Ghana', displayOrder: 1 },
      { imageUrl: '/images/projects/komenda-sugar-factory-ghana/02-page_2_img_1.jpg', caption: 'Cane Milling & Juice Extraction Section', displayOrder: 2 },
      { imageUrl: '/images/projects/komenda-sugar-factory-ghana/03-page_3_img_1.jpg', caption: 'Multi-Effect Evaporator Vessels', displayOrder: 3 },
      { imageUrl: '/images/projects/komenda-sugar-factory-ghana/04-page_4_img_1.jpg', caption: 'Sugar Boiling & Process House Equipment', displayOrder: 4 },
      { imageUrl: '/images/projects/komenda-sugar-factory-ghana/05-page_5_img_1.jpg', caption: 'Centrifugal & Process Utility Platform', displayOrder: 5 },
      { imageUrl: '/images/projects/komenda-sugar-factory-ghana/06-page_6_img_1.jpg', caption: 'Multi-Level Process Hall & Sugar Conveyor', displayOrder: 6 },
      { imageUrl: '/images/projects/komenda-sugar-factory-ghana/01-page_1_img_1.jpg', caption: 'Foundation Stone Plaque Laid by President of Ghana (2014)', displayOrder: 7 },
    ],
  },
  {
    slug: 'solar-power-project-seychelles',
    title: '1 MW (1000 kWp) Ground-Mounted & Rooftop Solar Power Project',
    category: 'POWER',
    status: 'COMPLETED',
    client: 'Public Utilities Corporation (PUC), Seychelles',
    location: 'Romainville Island & Mahé',
    country: 'Republic of Seychelles',
    capacity: '1000 kWp Ground + Distributed Rooftop PV',
    financing: 'Indian Grant Assistance',
    featured: true,
    coverImage: '/images/hero/hero-solar-seychelles.jpg',
    displayOrder: 2,
    summary:
      '1 MW ground-mounted solar power plant at Romainville Island alongside 100 kW, 30 kW, and residential rooftop PV systems inaugurated jointly on 08 April 2021.',
    scope: [
      '1 MW (1000 kWp) ground-mounted solar power plant at Romainville Island',
      '100 kW rooftop solar PV on Government buildings including the National Assembly',
      '30 kW rooftop solar PV on hospitals, government offices & Coast Guard buildings',
      '3 kW, 2 kW & 1.3 kW rooftop solar systems for local public residences',
    ],
    images: [
      { imageUrl: '/images/hero/hero-solar-seychelles.jpg', caption: 'Green-roof solar installation in Seychelles', displayOrder: 1 },
      { imageUrl: '/images/sectors/power-solar.jpg', caption: '1 MW ground-mounted solar array at Romainville Island', displayOrder: 2 },
      { imageUrl: '/images/projects/seychelles-govt-rooftop.jpg', caption: 'Government building rooftop solar array', displayOrder: 3 },
      { imageUrl: '/images/projects/seychelles-coastal-solar.jpg', caption: 'Coastal ground-mounted solar PV installation', displayOrder: 4 },
      { imageUrl: '/images/projects/seychelles-unveiling.jpg', caption: 'Project inauguration & plaque unveiling ceremony', displayOrder: 5 },
    ],
  },
  {
    slug: 'wcl-5mw-solar-chandrapur',
    title: '5 MW (AC) Grid-Connected Ground-Mounted Solar Power Plant — WCL Chandrapur',
    category: 'POWER',
    status: 'ONGOING',
    client: 'Western Coalfields Limited (WCL)',
    location: 'Chandrapur Area',
    country: 'India',
    capacity: '5 MW (AC) | Min. 40% DC Overload',
    financing: 'Turnkey Solar EPC',
    featured: true,
    coverImage: '/images/projects/seychelles-coastal-solar.jpg',
    displayOrder: 3,
    summary:
      'Design, engineering, procurement, fabrication, erection, installation, testing, and commissioning of a 5 MW (AC) grid-connected ground-mounted solar PV plant with minimum 40% DC overload capacity.',
    scope: [
      'Design, engineering, procurement & supply of PV modules, inverters, and balance of system',
      'Civil foundation, structural fabrication & mounting at Chandrapur Area, WCL, Maharashtra',
      'Erection, grid synchronization, testing & commissioning for 5 MW (AC) with >=40% DC overload',
    ],
    images: [
      { imageUrl: '/images/projects/seychelles-coastal-solar.jpg', caption: 'Ground-mounted solar PV array deployment', displayOrder: 1 },
    ],
  },
  {
    slug: '600-tpd-cement-plant-djibouti',
    title: '600 TPD Rotary Kiln Cement Plant — Ali Sabieh',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Ministry of Finance, Economy & Industry, Govt. of Djibouti',
    location: 'Ali Sabieh',
    country: 'Republic of Djibouti',
    capacity: '600 TPD Rotary Kiln',
    financing: 'Consortium of SEFTECH & Saboo Engineers',
    featured: true,
    coverImage: '/images/projects/600-tpd-cement-plant-djibouti/01-picture13.jpg',
    displayOrder: 4,
    summary:
      'Turnkey design, supply, civil works, erection, and commissioning of a 600 TPD rotary kiln cement plant with modern pollution control systems from limestone crushing to packing.',
    scope: [
      'Limestone primary jaw crusher, raw mill & pre-heater equipment',
      'Raw mill grinding, blending silos, rotary kiln, grate cooler & pollution control systems',
      'Cement mill, cement silos, separators & automated packing plant',
      'Associated civil engineering & electrical works',
    ],
    images: [
      { imageUrl: '/images/projects/600-tpd-cement-plant-djibouti/01-picture13.jpg', caption: '600 TPD Rotary Kiln Cement Plant, Ali Sabieh — View 1', displayOrder: 1 },
      { imageUrl: '/images/projects/600-tpd-cement-plant-djibouti/02-picture14.jpg', caption: '600 TPD Rotary Kiln Cement Plant, Ali Sabieh — View 2', displayOrder: 2 },
      { imageUrl: '/images/projects/600-tpd-cement-plant-djibouti/03-picture15.jpg', caption: '600 TPD Rotary Kiln Cement Plant, Ali Sabieh — View 3', displayOrder: 3 },
      { imageUrl: '/images/projects/600-tpd-cement-plant-djibouti/04-picture16.jpg', caption: '600 TPD Rotary Kiln Cement Plant, Ali Sabieh — View 4', displayOrder: 4 },
    ],
  },
  {
    slug: 'vskp-diesel-loco-shed-100-hhp',
    title: 'VSKP Diesel Loco Shed Augmentation for 100 HHP Locomotives',
    category: 'INFRASTRUCTURE',
    status: 'COMPLETED',
    client: 'IRCON International Limited / Indian Railways',
    location: 'Visakhapatnam (VSKP), Andhra Pradesh',
    country: 'India',
    capacity: '100 HHP Locos | 65/25/15 MT Cranes',
    financing: 'Composite Railway EPC',
    featured: true,
    coverImage: '/images/projects/vskp-diesel-loco-shed-100-hhp/01-picture1.png',
    displayOrder: 5,
    summary:
      'Turnkey railway infrastructure facility at VSKP Diesel Loco Shed including loco sheds, underground PITs, RCC culverts, PWay track works, substations, and heavy EOT cranes.',
    scope: [
      'Construction of heavy diesel loco sheds, underground PITs, RCC culverts & PWay track works',
      'Power & utilities integration with 2×250 kVA & 2×1000 kVA substations and distribution systems',
      'Supply & installation of EOT cranes (65 MT, 25 MT, 15 MT), rotary compressors & synchronized lifting jacks',
      'Supply, installation & commissioning of S&T materials, tools and plant machinery',
    ],
    images: [
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/01-picture1.png', caption: 'VSKP Diesel Loco Shed — Executed by SEFTECH India Pvt. Ltd.', displayOrder: 1 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/02-picture2.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 2', displayOrder: 2 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/03-picture3.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 3', displayOrder: 3 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/04-picture4.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 4', displayOrder: 4 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/05-picture5.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 5', displayOrder: 5 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/06-picture6.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 6', displayOrder: 6 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/07-picture7.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 7', displayOrder: 7 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/08-picture8.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 8', displayOrder: 8 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/09-picture9.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 9', displayOrder: 9 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/10-picture10.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 10', displayOrder: 10 },
      { imageUrl: '/images/projects/vskp-diesel-loco-shed-100-hhp/11-picture11.jpg', caption: 'VSKP Diesel Loco Shed Augmentation — Photo 11', displayOrder: 11 },
    ],
  },
  {
    slug: 'iocl-grassroot-lube-complex-chennai',
    title: 'Storage Tanks & Mechanical EPC Works — IOCL Grassroot Lube Complex',
    category: 'CHEMICALS_MINING',
    status: 'COMPLETED',
    client: 'Bridge & Roof Co. (India) Ltd. / Indian Oil Corporation Ltd.',
    location: 'Amullaivoyal & Vaikkadu, Chennai',
    country: 'India',
    capacity: 'Awarded Highest South Zone Turnover FY 2023-24',
    financing: 'Domestic EPC',
    featured: true,
    coverImage: '/images/projects/iocl-grassroot-lube-complex-chennai/01-iocl-chennai.jpg',
    displayOrder: 6,
    summary:
      'Design, detail engineering, supply, fabrication, erection, testing, calibration, painting, and insulation of storage tanks for IOCL Lube Oil Project—honored by Bridge & Roof for highest South Zone turnover (FY 2023-24).',
    scope: [
      'Design and detail engineering of vertical storage tanks & associated terminal equipment',
      'Supply, steel plate fabrication & site erection at Amullaivoyal and Vaikkadu, Chennai',
      'Hydro-testing, calibration, surface painting & thermal insulation',
    ],
    images: [
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/01-iocl-chennai.jpg', caption: 'Completed insulated IndianOil vertical storage tanks with access ladders and catwalks', displayOrder: 1 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/02-iocl-chennai.jpg', caption: 'Commissioned storage tank battery and interconnecting piping at Chennai', displayOrder: 2 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/03-iocl-chennai.jpg', caption: 'Row of completed insulated lube oil storage tanks with top walkways', displayOrder: 3 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/04-iocl-chennai.jpg', caption: 'Completed vertical tanks with structural platforms and piping manifold', displayOrder: 4 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/05-iocl-chennai.jpg', caption: 'BOTF-2 tank farm and MCC electrical control building', displayOrder: 5 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/06-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 6', displayOrder: 6 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/07-iocl-chennai.jpg', caption: 'Tank shell calibration and dimensional quality inspection on site', displayOrder: 7 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/08-iocl-chennai.jpg', caption: 'Tank bottom plate layout and foundation preparation works', displayOrder: 8 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/09-iocl-chennai.jpg', caption: 'Hydraulic jacking power packs deployed for synchronized tank erection', displayOrder: 9 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/10-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 10', displayOrder: 10 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/11-iocl-chennai.jpg', caption: 'Shell plate fit-up and engineering inspection during tank erection', displayOrder: 11 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/12-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 12', displayOrder: 12 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/13-iocl-chennai.jpg', caption: 'Internal helical heating coil installation inside vertical storage tank', displayOrder: 13 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/14-iocl-chennai.jpg', caption: 'Heavy crane rigging and pump-motor skid installation', displayOrder: 14 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/15-iocl-chennai.jpg', caption: 'Tank shell erection and structural alignment inspection', displayOrder: 15 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/16-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 16', displayOrder: 16 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/17-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 17', displayOrder: 17 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/18-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 18', displayOrder: 18 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/19-iocl-chennai.jpg', caption: 'Aerial overview of the tank farm complex and overhead pipe racks', displayOrder: 19 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/20-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 20', displayOrder: 20 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/21-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 21', displayOrder: 21 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/22-iocl-chennai.jpg', caption: 'IOCL Grassroot Lube Complex — Storage Tank Execution Photo 22', displayOrder: 22 },
      { imageUrl: '/images/projects/iocl-grassroot-lube-complex-chennai/23-iocl-chennai.jpg', caption: 'SEFTECH site engineering and mechanical execution team at Chennai', displayOrder: 23 },
    ],
  },
  {
    slug: 'rural-electrification-guinea-bissau',
    title: 'Rural Electrification & 5 MW Diesel Power Project — Guinea-Bissau',
    category: 'POWER',
    status: 'COMPLETED',
    client: 'Team 9 Agency Development Board, Govt. of Guinea-Bissau',
    location: '5 Towns Across Guinea-Bissau',
    country: 'Republic of Guinea-Bissau',
    capacity: '5 MW Generation | 132 km 30 kV',
    financing: 'EXIM Bank / Team 9 Protocol',
    featured: false,
    coverImage: '/images/projects/rural-electrification-guinea-bissau/01-screenshot-2026-12-12-102328.png',
    displayOrder: 7,
    summary:
      '5 MW diesel power generation station, 4 substations, 132 km of 30 kV transmission line, and distribution across 5 towns supplying ~5,000 houses plus solar streetlights.',
    scope: [
      '5 MW power generating station and 4 electrical substations',
      'Construction of 132 km of 30 kV transmission line serving 4 towns',
      'Power distribution network across 5 towns (~5,000 houses)',
      'Supply & installation of solar streetlights, vehicles, office equipment & operator training',
    ],
    images: [
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/01-screenshot-2026-12-12-102328.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 1', displayOrder: 1 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/02-screenshot-2026-12-12-102343.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 2', displayOrder: 2 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/03-screenshot-2026-12-12-102356.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 3', displayOrder: 3 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/04-screenshot-2026-12-12-102409.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 4', displayOrder: 4 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/05-screenshot-2026-12-12-102422.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 5', displayOrder: 5 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/06-screenshot-2026-12-12-102452.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 6', displayOrder: 6 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/07-screenshot-2026-12-12-102506.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 7', displayOrder: 7 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/08-screenshot-2026-12-12-102524.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 8', displayOrder: 8 },
      { imageUrl: '/images/projects/rural-electrification-guinea-bissau/09-screenshot-2026-12-12-102908.png', caption: 'Rural Electrification & 30 kV Distribution, Guinea-Bissau — View 9', displayOrder: 9 },
    ],
  },
  {
    slug: 'mango-tomato-processing-plant-guinea-bissau',
    title: 'Mango Juice (1,000 kg/hr) & Tomato Paste (500 kg/hr) Processing Plant',
    category: 'AGRICULTURE',
    status: 'COMPLETED',
    client: 'Team 9 Agency Development Board, Govt. of Guinea-Bissau',
    location: 'Safim',
    country: 'Republic of Guinea-Bissau',
    capacity: '1,000 kg/hr Mango | 500 kg/hr Tomato',
    financing: 'Team 9 Protocol',
    featured: false,
    coverImage: '/images/projects/mango-tomato-processing-plant-guinea-bissau/01_p1_canning_section_safim.jpg',
    displayOrder: 8,
    summary:
      'Composite agro-processing plant featuring 1,000 kg/hr mango juice and 500 kg/hr tomato paste processing lines with captive power, tractors, pumps, and civil infrastructure.',
    scope: [
      'Design, engineering, supply, installation & commissioning of 1,000 kg/hr mango juice & 500 kg/hr tomato paste lines',
      'Captive power supply system, DG set, control panels & internal electrification',
      'Civil construction, structural sheds, laboratory & administrative offices',
    ],
    images: [
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/01_p1_canning_section_safim.jpg', caption: 'Canning Section Safim — Guinea-Bissau', displayOrder: 1 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/02_p1_can_seamer_machine_safim.jpg', caption: 'Can Seamer Machine Safim — Guinea-Bissau', displayOrder: 2 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/03_p1_tomato_mango_crushing_processing.jpg', caption: 'Tomato Mango Crushing Processing — Guinea-Bissau', displayOrder: 3 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/04_p1_utilities.jpg', caption: 'Utilities — Guinea-Bissau', displayOrder: 4 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/05_p1_pm_inspecting_laboratory_qa.jpg', caption: 'PM Inspecting Laboratory QA — Guinea-Bissau', displayOrder: 5 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/06_p1_dignitaries_trial_run_visit.jpg', caption: 'Dignitaries Trial Run Visit — Guinea-Bissau', displayOrder: 6 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/07_p2_pm_agriculture_minister_trial_run.jpg', caption: 'PM Agriculture Minister Trial Run — Guinea-Bissau', displayOrder: 7 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/08_p2_jcbl_filler_section.jpg', caption: 'CBL Filler Section — Guinea-Bissau', displayOrder: 8 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/09_p2_blending_tank.jpg', caption: 'Blending Tank — Guinea-Bissau', displayOrder: 9 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/10_p2_cooking_kettle.jpg', caption: 'Cooking Kettle — Guinea-Bissau', displayOrder: 10 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/11_p2_automatic_bottle_filling_machine_1.jpg', caption: 'Automatic Bottle Filling Machine 1 — Guinea-Bissau', displayOrder: 11 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/12_p2_automatic_bottle_filling_machine_2.jpg', caption: 'Automatic Bottle Filling Machine 2 — Guinea-Bissau', displayOrder: 12 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/13_p2_bottling_line_safim.jpg', caption: 'Bottling Line Safim — Guinea-Bissau', displayOrder: 13 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/14_p2_pm_with_trainee_engineer.jpg', caption: 'PM With Trainee Engineer — Guinea-Bissau', displayOrder: 14 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/15_p3_dignitaries_visit_safim_plant.jpg', caption: 'Dignitaries Visit Safim Plant — Guinea-Bissau', displayOrder: 15 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/16_p3_plant_rear_area_view.jpg', caption: 'Plant Rear Area View — Guinea-Bissau', displayOrder: 16 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/17_p3_plant_front_area_view.jpg', caption: 'Plant Front Area View — Guinea-Bissau', displayOrder: 17 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/18_p3_reception_delivery_area_laboratory.jpg', caption: 'Reception Delivery Area Laboratory — Guinea-Bissau', displayOrder: 18 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/19_p4_plant_rear_area_view.jpg', caption: 'Plant Rear Area View — Guinea-Bissau', displayOrder: 19 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/20_p4_plant_area_view_front.jpg', caption: 'Plant Area View Front — Guinea-Bissau', displayOrder: 20 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/21_p4_plant_back_area_view.jpg', caption: 'Plant Back Area View — Guinea-Bissau', displayOrder: 21 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/22_p4_plant_and_greenhouse_view_1.jpg', caption: 'Plant And Greenhouse View 1 — Guinea-Bissau', displayOrder: 22 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/23_p4_lab_area_safim.jpg', caption: 'Lab Area Safim — Guinea-Bissau', displayOrder: 23 },
      { imageUrl: '/images/projects/mango-tomato-processing-plant-guinea-bissau/24_p4_plant_and_greenhouse_view_2.jpg', caption: 'Plant And Greenhouse View 2 — Guinea-Bissau', displayOrder: 24 },
    ],
  },
  {
    slug: 'hafed-turmeric-spices-cold-store-complex',
    title: 'HAFED Turmeric Oil (3 MT/day) & Powder (2.4 MT/day) Processing Complex',
    category: 'AGRICULTURE',
    status: 'COMPLETED',
    client: 'Haryana State Cooperative Supply & Marketing Federation Ltd. (HAFED)',
    location: 'Haryana',
    country: 'India',
    capacity: '3 MT/day Oil | 2.4 MT/day Powder',
    financing: 'Turnkey Agro-Processing EPC',
    featured: false,
    coverImage: '/images/projects/hafed-turmeric-spices-cold-store-complex/00-main.webp',
    displayOrder: 9,
    summary:
      'Design, manufacture, supply, installation, testing, and commissioning of a 3 MT/day Turmeric Oil Extraction Plant, 2.4 MT/day Turmeric Powder Plant, automated packaging, cold store, and multi-spices processing.',
    scope: [
      'Turmeric Oil Extraction Plant with 3 MT/day processing capacity',
      'Turmeric Powder Plant with 2.4 MT/day processing capacity & multi-spices lines',
      'Consumer-ready automated packaging lines & integrated cold storage facility',
    ],
    images: [
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/00-main.webp', caption: 'HAFED Spices & Cold Store Complex — Aerial View', displayOrder: 1 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/02-picture1.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 2', displayOrder: 2 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/03-picture2.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 3', displayOrder: 3 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/04-picture3.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 4', displayOrder: 4 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/05-picture4.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 5', displayOrder: 5 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/06-picture5.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 6', displayOrder: 6 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/07-picture6.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 7', displayOrder: 7 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/08-picture7.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 8', displayOrder: 8 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/09-picture8.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 9', displayOrder: 9 },
      { imageUrl: '/images/projects/hafed-turmeric-spices-cold-store-complex/10-picture9.jpg', caption: 'HAFED Turmeric & Spices Processing Facility — Photo 10', displayOrder: 10 },
    ],
  },
  {
    slug: 'sugarcane-nursery-50-ha-ghana',
    title: 'Mechanized Sugarcane Nursery Pilot (50 Hectares / 125 Acres)',
    category: 'AGRICULTURE',
    status: 'COMPLETED',
    client: 'Ministry of Trade and Industry, Ghana',
    location: 'Komenda, Central Region',
    country: 'Republic of Ghana',
    capacity: '50 Hectares (125 Acres)',
    financing: 'Turnkey Agricultural Development',
    featured: false,
    coverImage: '/images/sectors/agriculture.jpg',
    displayOrder: 10,
    summary:
      'Turnkey 50-hectare (125-acre) sugarcane nursery and mechanized farming pilot in Komenda including tractors, harvesters, and irrigation systems.',
    scope: [
      '50-hectare (125-acre) land development, ploughing & nursery bed establishment',
      'Supply of tractors, harvesters, fencing & irrigation systems',
    ],
    images: [
      { imageUrl: '/images/sectors/agriculture.jpg', caption: 'Tractor land preparation for sugarcane nursery', displayOrder: 1 },
    ],
  },
  {
    slug: 'foreign-service-institute-accra-ghana',
    title: 'Foreign Service Institute (G+3 RCC Building) — Accra',
    category: 'INFRASTRUCTURE',
    status: 'COMPLETED',
    client: 'Ministry of Foreign Affairs & Regional Integration, Govt. of Ghana',
    location: 'Accra',
    country: 'Republic of Ghana',
    capacity: 'G+3 RCC Institutional Complex',
    financing: 'Turnkey Building EPC',
    featured: false,
    coverImage: '/images/projects/foreign-service-institute-accra-ghana/06-picture6.jpg',
    displayOrder: 11,
    summary:
      'Turnkey structural design, G+3 RCC civil construction, MEP services, supply, installation, and commissioning of the Foreign Service Institute in Accra.',
    scope: [
      'Complete civil & structural G+3 RCC building construction',
      'Architectural facade, MEP works, interior finishing & commissioning',
    ],
    images: [
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/06-picture6.jpg', caption: 'Completed G+3 Foreign Service Institute Building — Front Facade, Accra', displayOrder: 1 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/07-picture7.jpg', caption: 'Completed G+3 Foreign Service Institute — Side Elevation', displayOrder: 2 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/08-picture8.jpg', caption: 'Handing-Over Ceremony & India–Ghana EXIM Banner', displayOrder: 3 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/09-picture9.jpg', caption: 'Foreign Service Institute Construction & Interior Works — Photo 4', displayOrder: 4 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/10-picture10.jpg', caption: 'Foreign Service Institute Construction & Interior Works — Photo 5', displayOrder: 5 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/11-picture11.jpg', caption: 'Official Key Handing-Over Ceremony — Accra, Ghana', displayOrder: 6 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/12-picture12.jpg', caption: 'Handover Delegation at Foreign Service Institute Entrance', displayOrder: 7 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/01-picture1.jpg', caption: 'Foreign Service Institute Construction & Interior Works — Photo 8', displayOrder: 8 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/02-picture2.jpg', caption: 'Foreign Service Institute Construction & Interior Works — Photo 9', displayOrder: 9 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/03-picture3.jpg', caption: 'Foreign Service Institute Construction & Interior Works — Photo 10', displayOrder: 10 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/04-picture4.jpg', caption: 'Foreign Service Institute Construction & Interior Works — Photo 11', displayOrder: 11 },
      { imageUrl: '/images/projects/foreign-service-institute-accra-ghana/05-picture5.jpg', caption: 'Foreign Service Institute Construction & Interior Works — Photo 12', displayOrder: 12 },
    ],
  },
  {
    slug: 'amrit-bharat-station-fobs',
    title: 'Amrit Bharat Station Scheme — Foot Over Bridges (RNQ, NUQ & GHQ)',
    category: 'INFRASTRUCTURE',
    status: 'ONGOING',
    client: 'Indian Railways',
    location: 'Dhanbad, Kharagpur & Bhopal',
    country: 'India',
    capacity: 'Multi-Station FOB Package',
    financing: 'Railway Structural EPC',
    featured: false,
    coverImage: '/images/projects/infra-hill-road.jpg',
    displayOrder: 12,
    summary:
      'Construction of FOB foundations and structural steel erection (bolting, riveting, welding & painting) plus ancillary works at RNQ, NUQ & GHQ stations under Amrit Bharat Station Scheme.',
    scope: [
      'Foundation civil works for Foot Over Bridges (FOBs)',
      'Fabrication, bolting, riveting, welding, painting & erection of FOB structural components',
      'Related station ancillary works across Dhanbad, Kharagpur & Bhopal divisions',
    ],
    images: [
      { imageUrl: '/images/projects/infra-hill-road.jpg', caption: 'Civil & structural infrastructure works', displayOrder: 1 },
    ],
  },
  {
    slug: 'dhanbad-coaching-sick-line-lhb',
    title: 'Dhanbad Coaching Sick Line Upgradation for LHB Coach Maintenance',
    category: 'INFRASTRUCTURE',
    status: 'ONGOING',
    client: 'Indian Railways (Dhanbad Division)',
    location: 'Dhanbad (DHN / KLKE End Side)',
    country: 'India',
    capacity: 'LHB Coach Maintenance Pit Extensions',
    financing: 'Composite Civil & Electrical EPC',
    featured: false,
    coverImage: '/images/projects/infra-jcb-excavation.jpg',
    displayOrder: 13,
    summary:
      'Composite civil and electrical works for upgradation of the Dhanbad (DHN) coaching sick line for LHB coach maintenance, including pit extensions at KLKE end side.',
    scope: [
      'Composite civil engineering works & inspection pit extensions at KLKE end side',
      'Electrical systems, workshop illumination & power utilities for LHB coach maintenance',
    ],
    images: [
      { imageUrl: '/images/projects/infra-jcb-excavation.jpg', caption: 'Site excavation and civil works', displayOrder: 1 },
    ],
  },
  {
    slug: 'wpo-bhopal-lhb-coach-poh-phase-1',
    title: 'CRWS Bhopal (Phase-I) — LHB Coach POH Facility Augmentation',
    category: 'INFRASTRUCTURE',
    status: 'ONGOING',
    client: 'Indian Railways (CRWS Bhopal)',
    location: 'Bhopal, Madhya Pradesh',
    country: 'India',
    capacity: 'LHB Coach POH Workshop',
    financing: 'Composite Railway EPC',
    featured: false,
    coverImage: '/images/projects/infra-retaining-wall-2.jpg',
    displayOrder: 14,
    summary:
      'Composite civil, electrical, and mechanical works for industrial sheds, track works, drainage, landscaping, electrification, and mechanical machinery at CRWS Bhopal.',
    scope: [
      'Construction of industrial sheds, ancillary buildings & railway track works',
      'Stormwater drainage system, landscaping & electrification works',
      'Procurement and commissioning of EOT cranes & mechanical plant machinery',
    ],
    images: [
      { imageUrl: '/images/projects/infra-retaining-wall-2.jpg', caption: 'Civil structural and masonry works', displayOrder: 1 },
    ],
  },
  {
    slug: 'wpo-kharagpur-lhb-coach-poh-phase-2',
    title: 'Kharagpur Workshop (Phase-II) — LHB Coach POH Augmentation',
    category: 'INFRASTRUCTURE',
    status: 'ONGOING',
    client: 'South Eastern Railway (Kharagpur Workshop)',
    location: 'Kharagpur, West Bengal',
    country: 'India',
    capacity: 'LHB Coach POH Phase II',
    financing: 'Composite Railway EPC',
    featured: false,
    coverImage: '/images/projects/infra-hill-road.jpg',
    displayOrder: 15,
    summary:
      'Construction of an industrial shed with PEB, inspection pit, ESS, track works, electrification, and procurement of mechanical machinery at Kharagpur Workshop.',
    scope: [
      'Industrial shed with Pre-Engineered Building (PEB), inspection pit & track works',
      'Electric Sub-Station (ESS), electrification & industrial illumination',
      'Procurement and commissioning of specialized mechanical workshop machinery',
    ],
    images: [
      { imageUrl: '/images/projects/infra-hill-road.jpg', caption: 'Site grading and civil infrastructure works', displayOrder: 1 },
    ],
  },
  {
    slug: 'sifed-automatic-tmr-feed-factory',
    title: 'SIFED Automatic Total Mixed Ration (TMR) Feed Factory',
    category: 'AGRICULTURE',
    status: 'ONGOING',
    client: 'M/s SIFED & Ethnic Cows Pvt. Ltd.',
    location: 'Uttarakhand',
    country: 'India',
    capacity: '25,000 MT/yr (Expandable to 50,000 MT)',
    financing: 'Turnkey Industrial Agro Contract',
    featured: false,
    coverImage: '/images/projects/komenda-evaporators.jpg',
    displayOrder: 16,
    summary:
      'Supply, installation, testing, and commissioning of an automated 25,000 MT annual capacity Total Mixed Ration cattle feed factory.',
    scope: [
      'Supply of baling section (Orkel Mc-850), quality control, mixing & conveyor systems',
      'Complete mechanical installation for fully automatic TMR feed production unit',
      'Internal electrical wiring, panel boards, meters & control wiring',
      '1-month demonstration trial run & client operator training',
    ],
    images: [
      { imageUrl: '/images/projects/komenda-evaporators.jpg', caption: 'Automated plant machinery & process line', displayOrder: 1 },
    ],
  },
  {
    slug: 'govt-polytechnic-barkot-uttarkashi',
    title: 'Additional Institutional Blocks at Govt. Polytechnic, Barkot',
    category: 'INFRASTRUCTURE',
    status: 'ONGOING',
    client: 'Uttarakhand Peyjal Sansadhan Vikas Nirman Nigam',
    location: 'Barkot, Uttarkashi, Uttarakhand',
    country: 'India',
    capacity: 'Institutional Campus Expansion',
    financing: 'State Public Works EPC',
    featured: false,
    coverImage: '/images/projects/infra-retaining-wall-1.jpg',
    displayOrder: 17,
    summary:
      'Construction of additional academic blocks from foundation to finishing along with hill-slope retaining walls and approach road works.',
    scope: [
      'Building construction from foundation to finishing',
      'Stone masonry retaining walls & slope stabilization',
      'Approach road grading and campus civil infrastructure',
    ],
    images: [
      { imageUrl: '/images/projects/infra-retaining-wall-1.jpg', caption: 'Stone retaining wall & hill road at Barkot site', displayOrder: 1 },
      { imageUrl: '/images/projects/infra-retaining-wall-2.jpg', caption: 'Masonry retaining wall construction', displayOrder: 2 },
    ],
  },
  {
    slug: 'ali-sabieh-mining-phase-2-djibouti',
    title: 'Ali Sabieh Cement Plant Phase II — Mining Equipment & Civil Works',
    category: 'CHEMICALS_MINING',
    status: 'ONGOING',
    client: 'Ministry of Finance, Economy & Industry, Govt. of Djibouti',
    location: 'Ali Sabieh',
    country: 'Republic of Djibouti',
    capacity: 'Quarry & Mining Infrastructure',
    financing: 'Turnkey Supply & Civil Contract',
    featured: false,
    coverImage: '/images/projects/infra-jcb-excavation.jpg',
    displayOrder: 18,
    summary:
      'Supply, transportation, site assembly, testing, and commissioning of mining equipment, survey instruments, RO plant, and quarry civil infrastructure.',
    scope: [
      'Supply of survey & geology instruments and preparation of mining plan',
      'Civil works for mines office, workshop, garage, canteen, fencing & storage tanks',
      'Primary jaw crusher, heavy mining equipment assembly & RO water plant',
    ],
    images: [
      { imageUrl: '/images/projects/infra-jcb-excavation.jpg', caption: 'Earthmoving and site excavation works', displayOrder: 1 },
    ],
  },
  {
    slug: 'ethiopia-potash-mining-project',
    title: 'Potash Mining Project — Federal Democratic Republic of Ethiopia',
    category: 'CHEMICALS_MINING',
    status: 'INVESTMENT',
    client: 'Ministry of Mines & Energy, Govt. of Ethiopia',
    location: 'Dallol / Afar Region',
    country: 'Ethiopia',
    capacity: 'US$1.5 Billion Investment Initiative',
    financing: 'Direct Resource Concession (Signed 10 Dec 2007)',
    featured: false,
    coverImage: '/images/projects/infra-jcb-excavation.jpg',
    displayOrder: 19,
    summary:
      'One of the largest investment initiatives initiated by an Indian company in Africa—a US$1.5 billion potash mining license signed with Ethiopia on 10 December 2007.',
    scope: [
      'Mining concession license executed with Ministry of Mines & Energy, Ethiopia',
      'Geological exploration, drilling & resource development assessment',
    ],
    images: [
      { imageUrl: '/images/projects/infra-jcb-excavation.jpg', caption: 'Field exploration & earthwork site', displayOrder: 1 },
    ],
  },
  {
    slug: 'ntpc-farakka-fuel-oil-handling-500mw',
    title: 'Fuel Oil Handling & Storage System — 500 MW Power Plant, NTPC Farakka',
    category: 'POWER',
    status: 'COMPLETED',
    client: 'NTPC Limited',
    location: 'Farakka, West Bengal',
    country: 'India',
    capacity: '500 MW Power Plant Auxiliary System',
    financing: 'Turnkey EPC',
    featured: false,
    coverImage: '/images/projects/extra/ntpc-farakka-power-station.jpg',
    displayOrder: 20,
    summary:
      'Designing, engineering, supply, erection, and commissioning of the fuel oil handling and storage system for the 500 MW thermal power plant of NTPC at Farakka.',
    scope: [
      'Design and engineering of fuel oil storage and handling system',
      'Procurement, supply & mechanical erection of tanks, piping & pumping units',
      'Testing & commissioning for 500 MW thermal power plant operations',
    ],
    images: [
      { imageUrl: '/images/projects/extra/ntpc-farakka-power-station.jpg', caption: 'NTPC Farakka 500 MW Super Thermal Power Plant, West Bengal', displayOrder: 1 },
    ],
  },
  {
    slug: 'kseb-brahmapuram-100mw-diesel-power',
    title: 'Offset Utilities for 5×20 MW (100 MW) Diesel Power Plants — KSEB Brahmapuram',
    category: 'POWER',
    status: 'COMPLETED',
    client: 'Central Diesel Export / Kerala State Electricity Board (KSEB)',
    location: 'Brahmapuram, Kochi, Kerala',
    country: 'India',
    capacity: '5 × 20 MW (100 MW) Diesel Power',
    financing: 'Power Plant Utility Package',
    featured: false,
    coverImage: '/images/projects/extra/kseb-diesel-power-genset-plant.jpg',
    displayOrder: 21,
    summary:
      'Engineering, supply, and execution of offset utilities for 5×20 MW (100 MW) diesel power plants executed for Central Diesel Export and Kerala State Electricity Board near Kochi.',
    scope: [
      'Balance-of-plant and offset utility systems for 5×20 MW diesel generating units',
      'Fuel, cooling, electrical & mechanical integration works at Brahmapuram',
    ],
    images: [
      { imageUrl: '/images/projects/extra/kseb-diesel-power-genset-plant.jpg', caption: 'Heavy diesel generating units & offset utility piping', displayOrder: 1 },
    ],
  },
  {
    slug: 'kpcl-bangalore-120mw-power-plant',
    title: '120 MW Diesel Power Plant Supply — KPCL Bangalore',
    category: 'POWER',
    status: 'COMPLETED',
    client: 'Karnataka Power Corporation Limited (KPCL)',
    location: 'Near Bengaluru, Karnataka',
    country: 'India',
    capacity: '120 MW Power Plant',
    financing: 'Power Generation Supply & EPC',
    featured: false,
    coverImage: '/images/projects/extra/kpcl-power-substation-switchyard.jpg',
    displayOrder: 22,
    summary:
      'Supply and execution support for a 120 MW power generation facility for Karnataka Power Corporation Limited near Bengaluru.',
    scope: [
      'Heavy power generation equipment and plant engineering supply',
      'Utility integration and commissioning support for 120 MW capacity',
    ],
    images: [
      { imageUrl: '/images/projects/extra/kpcl-power-substation-switchyard.jpg', caption: 'High-voltage power substation & switchyard bay', displayOrder: 1 },
    ],
  },
  {
    slug: 'iocl-jaipur-kbpl-tops-terminal',
    title: '2,80,000 cu.m. Petroleum Products Storage Terminal — IOCL KBPL-TOPS Jaipur',
    category: 'CHEMICALS_MINING',
    status: 'COMPLETED',
    client: 'Indian Oil Corporation Ltd. (IOCL)',
    location: 'Jaipur, Rajasthan',
    country: 'India',
    capacity: '2,80,000 cu.m. Storage Terminal',
    financing: 'Turnkey Terminal EPC',
    featured: false,
    coverImage: '/images/projects/extra/iocl-jaipur-petroleum-terminal.jpg',
    displayOrder: 23,
    summary:
      'Design, engineering, supply, erection, and commissioning of a 2,80,000 cu.m. petroleum products storage terminal on a turnkey basis including civil, electrical, and instrumentation work for IOCL KBPL-TOPS at Jaipur.',
    scope: [
      'Design & detail engineering of 2,80,000 cu.m. petroleum tankage terminal',
      'Civil foundations, tank fabrication, erection & mechanical piping',
      'Electrical distribution, instrumentation & turnkey commissioning',
    ],
    images: [
      { imageUrl: '/images/projects/extra/iocl-jaipur-petroleum-terminal.jpg', caption: 'Large-scale petroleum products tank farm & pipe rack complex', displayOrder: 1 },
    ],
  },
  {
    slug: 'iocl-karnal-lpg-horton-spheres',
    title: '6 Nos. 17m Dia (1,500 Tonnes) LPG Horton Spheres — IOCL Karnal',
    category: 'CHEMICALS_MINING',
    status: 'COMPLETED',
    client: 'Indian Oil Corporation Ltd. (IOCL)',
    location: 'Karnal, Haryana',
    country: 'India',
    capacity: '6 × 17m Dia | 1,500 MT LPG Storage',
    financing: 'Turnkey LPG Terminal EPC',
    featured: false,
    coverImage: '/images/projects/extra/iocl-karnal-lpg-horton-sphere.jpg',
    displayOrder: 24,
    summary:
      'Design, engineering, supply, erection, and commissioning of 6 units of 17-meter diameter LPG Horton Spheres with 1,500 tonnes storage capacity for Indian Oil Corporation at Karnal.',
    scope: [
      'Engineering and fabrication of 6 × 17 m diameter LPG Horton Spheres',
      'Site erection, stress relieving, hydro-testing & safety calibration',
      'Associated LPG terminal piping and commissioning for 1,500 MT storage',
    ],
    images: [
      { imageUrl: '/images/projects/extra/iocl-karnal-lpg-horton-sphere.jpg', caption: 'High-pressure spherical LPG Horton Sphere storage vessel', displayOrder: 1 },
    ],
  },
  {
    slug: 'iocl-mathura-refinery-desalter',
    title: 'Refinery Desalter Package — IOCL Mathura Refinery',
    category: 'CHEMICALS_MINING',
    status: 'COMPLETED',
    client: 'Indian Oil Corporation Ltd. (IOCL)',
    location: 'Mathura, Uttar Pradesh',
    country: 'India',
    capacity: 'Crude Desalter Unit',
    financing: 'Refinery EPC Package',
    featured: false,
    coverImage: '/images/projects/extra/iocl-mathura-desalter-vessel.jpg',
    displayOrder: 25,
    summary:
      'Design, engineering, supply, erection, and commissioning of a desalter package for Indian Oil Corporation Ltd. at Mathura Refinery.',
    scope: [
      'Process and mechanical design of crude oil desalter vessel package',
      'Supply, fabrication, refinery site erection & commissioning',
    ],
    images: [
      { imageUrl: '/images/projects/extra/iocl-mathura-desalter-vessel.jpg', caption: 'Heavy flanged refinery pressure vessel fabrication', displayOrder: 1 },
    ],
  },
  {
    slug: 'pravara-ssk-acetaldehyde-glyoxal-plant',
    title: '10 TPD Acetaldehyde & 5 TPD Glyoxal Chemical Plants — Pravara SSK',
    category: 'CHEMICALS_MINING',
    status: 'COMPLETED',
    client: 'Pravara Sahakari Sakhar Karkhana Ltd.',
    location: 'Pravaranagar, Maharashtra',
    country: 'India',
    capacity: '10 TPD Acetaldehyde | 5 TPD Glyoxal',
    financing: 'Turnkey Chemical EPC',
    featured: false,
    coverImage: '/images/projects/extra/pravara-chemical-process-vessel.jpg',
    displayOrder: 26,
    summary:
      'Design, engineering, supply, erection, and commissioning of downstream chemical plants producing 10 TPD Acetaldehyde and 5 TPD Glyoxal for Pravara SSK Ltd. at Pravaranagar, Maharashtra.',
    scope: [
      'Process design and detail engineering for 10 TPD Acetaldehyde & 5 TPD Glyoxal lines',
      'Supply of distillation columns, reactors, vessels & process piping',
      'Site erection, trial runs & chemical plant commissioning',
    ],
    images: [
      { imageUrl: '/images/projects/extra/pravara-chemical-process-vessel.jpg', caption: 'Tubular reactor and process vessel on assembly rotators', displayOrder: 1 },
    ],
  },
  {
    slug: 'polymer-modified-bitumen-pmb-plant',
    title: 'Polymer Modified Bitumen (PMB) Plant Initiative',
    category: 'CHEMICALS_MINING',
    status: 'INVESTMENT',
    client: 'SEFTECH Industrial Investment Initiative',
    location: 'India',
    country: 'India',
    capacity: 'Turnkey PMB Production Facility',
    financing: 'Strategic Industrial Investment',
    featured: false,
    coverImage: '/images/projects/extra/pmb-bitumen-plant-tanks.jpg',
    displayOrder: 27,
    summary:
      'Strategic industrial initiative in Polymer Modified Bitumen (PMB) plant engineering and production for highway and infrastructure surfacing applications.',
    scope: [
      'Techno-economic development and turnkey plant configuration for PMB production',
      'Heated storage tankage, polymer blending & thermal oil process systems',
    ],
    images: [
      { imageUrl: '/images/projects/extra/pmb-bitumen-plant-tanks.jpg', caption: 'Polymer Modified Bitumen (PMB) heated storage tanks', displayOrder: 1 },
    ],
  },
  {
    slug: 'abyssinia-cement-plant-ethiopia',
    title: '200 TPD Cement Plant — Abyssinia Cement PLC, Addis Ababa',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Abyssinia Cement PLC',
    location: 'Addis Ababa',
    country: 'Ethiopia',
    capacity: '200 TPD Cement Plant',
    financing: 'Turnkey Industrial Export',
    featured: false,
    coverImage: '/images/projects/extra/abyssinia-cement-ethiopia.jpg',
    displayOrder: 28,
    summary:
      'Supply and execution of a 200 TPD cement manufacturing plant for Abyssinia Cement PLC in Addis Ababa, Ethiopia.',
    scope: [
      'Design, engineering & supply of 200 TPD cement plant machinery',
      'Crushing, grinding, pyro-processing & cement packing systems',
    ],
    images: [
      { imageUrl: '/images/projects/extra/abyssinia-cement-ethiopia.jpg', caption: 'Cement manufacturing silos, conveyors & milling plant in Ethiopia', displayOrder: 1 },
    ],
  },
  {
    slug: 'derba-midrock-cement-plant-ethiopia',
    title: '1,000 TPD Cement Plant — Derba Midrock Cement PLC, Ethiopia',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Derba Midrock Cement PLC',
    location: 'Ethiopia',
    country: 'Ethiopia',
    capacity: '1,000 TPD Cement Plant',
    financing: 'Industrial Equipment & EPC',
    featured: false,
    coverImage: '/images/projects/extra/derba-midrock-cement-ethiopia.jpg',
    displayOrder: 29,
    summary:
      'Engineering and equipment supply for a 1,000 TPD cement manufacturing plant for Derba Midrock Cement PLC in Ethiopia.',
    scope: [
      'Heavy cement machinery engineering and supply for 1,000 TPD plant',
      'Raw mill, kiln line & pollution control systems integration',
    ],
    images: [
      { imageUrl: '/images/projects/extra/derba-midrock-cement-ethiopia.jpg', caption: 'Large-scale Ethiopian cement plant & conveyor tower complex', displayOrder: 1 },
    ],
  },
  {
    slug: 'jai-kissan-sugar-yavatmal-2500tcd',
    title: '2,500 TCD Sugar Plant — Jai Kissan Sahakari Sakhar Karkhana, Yavatmal',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Jai Kissan Sahakari Sakhar Karkhana Ltd.',
    location: 'Yavatmal, Maharashtra',
    country: 'India',
    capacity: '2,500 TCD Sugar Plant',
    financing: 'Turnkey Sugar EPC',
    featured: false,
    coverImage: '/images/projects/extra/sugar-mill-house-yavatmal.jpg',
    displayOrder: 30,
    summary:
      'Turnkey design, manufacturing, supply, erection, and commissioning of a 2,500 TCD cane sugar plant at Yavatmal, Maharashtra.',
    scope: [
      'Complete 2,500 TCD milling house, boiling house & centrifugal stations',
      'Steam generation boilers, erection & season trial commissioning',
    ],
    images: [
      { imageUrl: '/images/projects/extra/sugar-mill-house-yavatmal.jpg', caption: 'Sugar mill house structural & crushing bay', displayOrder: 1 },
    ],
  },
  {
    slug: 'akola-zilla-sugar-2500tcd',
    title: '2,500 TCD Sugar Plant — Akola Zilla Sahakari Sakhar Karkhana Ltd.',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Akola Zilla Sahakari Sakhar Karkhana Ltd.',
    location: 'Akola, Maharashtra',
    country: 'India',
    capacity: '2,500 TCD Sugar Plant',
    financing: 'Turnkey Sugar EPC',
    featured: false,
    coverImage: '/images/projects/extra/sugar-drive-gears-akola.jpg',
    displayOrder: 31,
    summary:
      'Turnkey engineering, machinery fabrication, supply, and commissioning of a 2,500 TCD sugar factory for Akola Zilla Sahakari Sakhar Karkhana Ltd.',
    scope: [
      'Design, supply & erection of 2,500 TCD cane processing and evaporation house',
      'Process piping, instrumentation & commercial crushing commissioning',
    ],
    images: [
      { imageUrl: '/images/projects/extra/sugar-drive-gears-akola.jpg', caption: 'Cane milling drive train & gearbox installation', displayOrder: 1 },
    ],
  },
  {
    slug: 'shankar-sugar-nanded-1250tcd',
    title: '1,250 TCD Sugar Plant — Shankar Sahakari Sakhar Karkhana, Nanded',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Shankar Sahakari Sakhar Karkhana',
    location: 'Nanded, Maharashtra',
    country: 'India',
    capacity: '1,250 TCD Sugar Plant',
    financing: 'Turnkey Sugar EPC',
    featured: false,
    coverImage: '/images/projects/extra/sugar-boiling-crystallizer-nanded.jpg',
    displayOrder: 32,
    summary:
      'Turnkey supply, erection, and commissioning of a 1,250 TCD cooperative sugar plant for Shankar Sahakari Sakhar Karkhana in Nanded, Maharashtra.',
    scope: [
      'Milling, clarification, evaporation, boiling & centrifugal equipment package',
      'On-site mechanical erection, hydro-testing & plant commissioning',
    ],
    images: [
      { imageUrl: '/images/projects/extra/sugar-boiling-crystallizer-nanded.jpg', caption: 'Sugar process house boiling & clarification vessels', displayOrder: 1 },
    ],
  },
  {
    slug: 'sravasti-kisan-sugar-nanpara-1250tcd',
    title: '1,250 TCD Sugar Plant — Sravasti Kisan Sahakari Chini Mills, Nanpara',
    category: 'INDUSTRIAL_PLANT',
    status: 'COMPLETED',
    client: 'Sravasti Kisan Sahakari Chini Mills Ltd.',
    location: 'Nanpara, Uttar Pradesh',
    country: 'India',
    capacity: '1,250 TCD Sugar Plant',
    financing: 'Turnkey Sugar EPC',
    featured: false,
    coverImage: '/images/projects/extra/sugar-cogen-plant-nanpara.jpg',
    displayOrder: 33,
    summary:
      'Turnkey design, machinery supply, erection, and commissioning of a 1,250 TCD sugar factory for Sravasti Kisan Sahakari Chini Mills Ltd. at Nanpara, UP.',
    scope: [
      'Complete 1,250 TCD sugar factory process house & milling equipment',
      'Installation, commissioning & operational handover',
    ],
    images: [
      { imageUrl: '/images/projects/extra/sugar-cogen-plant-nanpara.jpg', caption: 'Sugar mill & cogeneration complex in Uttar Pradesh', displayOrder: 1 },
    ],
  },
];

const SUGAR_PLANTS = [
  { srNo: 1, plantName: 'Jaikisan Sahakari Sakhar Karkhana Ltd.', location: 'Yavatmal, Maharashtra', capacity: '2500 TCD' },
  { srNo: 2, plantName: 'The Kisan Sahkari Chini Mills Ltd.', location: 'Sampurna Nagar, Lakhimpur Kheri, UP', capacity: '2500 TCD' },
  { srNo: 3, plantName: 'The Kisan Sahakari Chini Mills Ltd.', location: 'Semikhera, Bareilly, UP', capacity: '2500 TCD' },
  { srNo: 4, plantName: 'Shree Mahuva Pradesh Sahkari Khand Udyog Mandali Ltd.', location: 'Mahuva, Surat, Gujarat', capacity: '2500 TCD' },
  { srNo: 5, plantName: 'The UP State Sugar Corporation Ltd.', location: 'Siswa Bazar, Gorakhpur, UP', capacity: '2500 TCD' },
  { srNo: 6, plantName: 'Akola Zilla Sahakari Sakhar Karkhana Ltd.', location: 'Akola, Maharashtra', capacity: '2500 TCD' },
  { srNo: 7, plantName: 'Ambadevi Sahakari Sakhar Karkhana Ltd.', location: 'Amravati, Maharashtra', capacity: '2500 TCD' },
  { srNo: 8, plantName: 'Vadodara Dist. Co-operative Sugarcane Grower’s Union Ltd.', location: 'Vadodara, Gujarat', capacity: '2500 TCD' },
  { srNo: 9, plantName: 'Padmashri Dr. V. V. Patil Sahakari Sakhar Karkhana Ltd.', location: 'Pravarnagar, Maharashtra', capacity: '4000 TCD' },
  { srNo: 10, plantName: 'N.P.K.R.R. Co-operative Sugar Mills', location: 'Mayiladuthurai, Tamil Nadu', capacity: '1500 TCD' },
  { srNo: 11, plantName: 'The Kisaan Sahakari Chini Mills Ltd.', location: 'Puranpur, Pilibhit, UP', capacity: '1250 TCD' },
  { srNo: 12, plantName: 'Parner Sahakari Sakhar Karkhana Ltd.', location: 'Parner, Ahmednagar, Maharashtra', capacity: '1250 TCD' },
  { srNo: 13, plantName: 'Shankar Sahakari Sakhar Karkhana', location: 'Nanded, Maharashtra', capacity: '1250 TCD' },
  { srNo: 14, plantName: 'Nayagarh Co-operative Sugar Industries Ltd.', location: 'Nayagarh, Odisha', capacity: '1250 TCD' },
  { srNo: 15, plantName: 'Tiruttani Co-operative Sugar Mills Ltd.', location: 'Tiruttani, Tamil Nadu', capacity: '1250 TCD' },
  { srNo: 16, plantName: 'Ukai Pradesh Sahakari Khand Udyog Mandali Ltd.', location: 'Vyara, Gujarat', capacity: '1250 TCD' },
  { srNo: 17, plantName: 'Someshwar Sahakari Sakhar Karkhana Niyamit', location: 'Chunchunkatte, Karnataka', capacity: '1250 TCD' },
  { srNo: 18, plantName: 'The Shakari Sakhar Karkhana Niyamit', location: 'Aland, Gulbarga, Karnataka', capacity: '1250 TCD' },
  { srNo: 19, plantName: 'The Majha Co-operative Mills Ltd.', location: 'Tarn Taran, Punjab', capacity: '1250 TCD' },
  { srNo: 20, plantName: 'Sravasti Kisan Sahkari Chini Mills Ltd.', location: 'Nanpara, UP', capacity: '1250 TCD' },
  { srNo: 21, plantName: 'Komenda Sugar Factory (Ministry of Trade & Industry)', location: 'KEEA District, Central Region, Ghana', capacity: '1250 TCD' },
];

const PAGES = [
  {
    slug: 'home',
    title: 'Home',
    heroTitle: 'Building beyond boundaries. Engineering beyond expectations.',
    heroSubtitle:
      'For 50 years since 1975, SEFTECH India Pvt. Ltd. has delivered ISO 9001:2015 certified turnkey EPC solutions across Power, Solar, Sugar & Cement Plants, Railways, T&D, and Agro-Processing in India, Africa, and Indian Ocean markets.',
    heroImage: '/images/hero/hero-solar-seychelles.jpg',
    metaTitle: 'SEFTECH India Pvt. Ltd. | Global EPC & Industrial Infrastructure',
    metaDescription:
      'ISO 9001:2015 certified EPC company (Est. 1975) delivering turnkey Power, Solar (up to 25 MW), Sugar & Cement Plants, Railways, and Agro-Processing projects.',
    sections: {
      welcomeHeading: '50 Years of Multi-Sector EPC Engineering',
      welcomeBody:
        'For 50 years since our incorporation in 1975, SEFTECH India Private Limited has delivered benchmark-setting engineering, procurement, and construction solutions across global markets. From concept to commissioning, we maintain ISO 9001:2015 standards and rigorous safety protocols—executing turnkey projects across India, Ghana, Guinea-Bissau, Djibouti, and Seychelles.',
      quote: 'Building beyond boundaries. Engineering beyond expectations.',
    },
  },
  {
    slug: 'about',
    title: 'About Us',
    subtitle: '50 Years of Engineering, Procurement & Construction Excellence (Est. 1975)',
    heroTitle: 'About SEFTECH India Pvt. Ltd.',
    heroSubtitle:
      'ISO 9001:2015 certified global EPC partner with 50+ completed projects across India, Africa, and Indian Ocean markets.',
    heroImage: '/images/projects/komenda-access-road.jpg',
    metaTitle: 'About Us | SEFTECH India Pvt. Ltd.',
    metaDescription:
      'Learn about SEFTECH India Pvt. Ltd. (Est. 1975), ISO 9001:2015 certification, Mumbai Registered Office, and global EPC footprint.',
    sections: {
      overview:
        'For 50 years, SEFTECH India Private Limited has delivered engineering, procurement, and construction solutions across India and global markets. Headquartered in Mumbai, we pair ISO 9001:2015 quality systems with integrated project management, safety protocols, and EXIM Bank / G2G execution.',
      mission:
        'To emerge as a global leader in project management and infrastructure development and to achieve excellence through best practices across every sector SEFTECH operates in.',
      belief:
        'We do not succeed unless our customers do. Beginning with fabrication and advancing into multi-sector turnkey EPC execution, we foster long-term partnerships that transcend typical client relationships.',
      responsibility:
        'Our integrated project management systems and rigorous safety protocols define our work—ensuring occupational health, environmental stewardship, and infrastructure built to stand the test of time.',
      roles: [
        'EPC Contractor',
        'Project Developer',
        'Equipment Manufacturer',
        'Operation & Maintenance',
        'Technical Consultant',
        'Service Provider',
      ],
    },
  },
  {
    slug: 'services',
    title: 'Our Services & Core Expertise',
    subtitle: 'Integrated EPC Capabilities Across 11 Core Industrial Sectors',
    heroTitle: 'Industry & Sector Expertise',
    heroSubtitle:
      'Customized turnkey EPC delivery across Sugar, Cement, Solar & Power, Transmission & Distribution, Railways, Infrastructure, Agro-Processing, and Tankages.',
    heroImage: '/images/projects/komenda-process-hall.jpg',
    metaTitle: 'Industry & Sector Expertise | SEFTECH India Pvt. Ltd.',
    metaDescription:
      'Explore SEFTECH EPC services across Sugar (1250–10,000+ TCD), Cement (300–1,250 TPD), Solar (up to 25 MW), T&D (400 kV–11 kV), Railways, and Agro-Processing.',
    sections: {
      whatWeDo: [
        'Conceptualize Projects',
        'Plan, Design & Engineer Projects',
        'Carry out feasibility studies, EIA, and techno-economic surveys',
        'Organise financial closures',
        'Implement projects on turn-key basis through consortium partners of global repute',
        'Support overall & industrial development of partner nations',
        'Contribute significantly to social development in operating regions',
      ],
      coreSectors: [
        'Sugar (1,250 – 10,000+ TCD)',
        'Cement (300 – 1,250 TPD)',
        'Railways & Heavy Engineering',
        'Solar (up to 25 MW) & Power (up to 120 MW)',
        'Transmission & Distribution (400 kV – 11 kV)',
        'Agriculture & Food Processing',
        'Infrastructure & Institutional Buildings',
        'LPG & Oil Terminals / Tankages',
        'Chemicals, Petrochemicals & Fertilisers',
        'Mining & Construction Equipment',
        'SME Development',
      ],
    },
  },
  {
    slug: 'projects',
    title: 'Projects Portfolio',
    subtitle: '50+ Completed Turnkey Facilities, Ongoing Railway/Solar Works & Strategic Investments',
    heroTitle: 'Delivered & Ongoing EPC Projects',
    heroSubtitle:
      'Proven execution across Ghana, Djibouti, Guinea-Bissau, Seychelles, Ethiopia, and pan-India public-sector undertakings.',
    heroImage: '/images/projects/seychelles-rooftop-banner.jpg',
    metaTitle: 'Projects Portfolio | SEFTECH India Pvt. Ltd.',
    metaDescription:
      'Browse SEFTECH completed and ongoing EPC projects including Komenda Sugar, Seychelles Solar, WCL 5 MW Solar, VSKP Loco Shed, Amrit Bharat FOBs, and IOCL Tankages.',
    sections: {},
  },
  {
    slug: 'infrastructure',
    title: 'Infrastructure, Heavy Engineering & Capabilities',
    subtitle: 'We Do Not Buy Our Heavy Plant. We Make It.',
    heroTitle: 'Heavy Engineering, Fabrication & Quality Infrastructure',
    heroSubtitle:
      'We do not buy our Heavy Plant. We make it—backed by ISO 9001:2015 certification, a 60+ engineering workforce, and in-house heavy fabrication since 1978.',
    heroImage: '/images/projects/komenda-evaporators.jpg',
    metaTitle: 'Infrastructure, Heavy Engineering & Capabilities | SEFTECH India Pvt. Ltd.',
    metaDescription:
      'We do not buy our Heavy Plant. We make it. SEFTECH ISO 9001:2015 certification, Bridge & Roof recognition, heavy fabrication machinery, ASME U standards, and sugar plant track record.',
    sections: {
      eyebrow: 'Heavy Engineering & Fabrication',
      headline: 'We Do Not Buy Our Heavy Plant. We Make It.',
      descriptionPrimary:
        'Critical machinery and heavy equipment for our turnkey plants are engineered, fabricated, and quality-tested.',
      descriptionSecondary:
        'One Group owns the drawing, the weld, shop inspection, and site commissioning. That is how project schedules hold, quality stays uncompromised, and critical spares remain supported decades after handover.',
      executionHighlight:
        'One Contractor, Concept to Commissioning — Feasibility, Detail Engineering, Heavy Equipment Fabrication, Site Erection, Testing, Commissioning & Aftercare Spares.',
      stats: [
        { value: '1978', label: 'Fabricating Since' },
        { value: '100 MT', label: 'Single-Piece Handled' },
        { value: 'ASME U', label: "National Board 'R' Standards" },
        { value: 'ISO 9001', label: 'Certified QMS (2025–2028)' },
      ],
      approvals: [
        'Toyo Engineers',
        'F.L. Schmidt',
        'Foster Wheeler',
        'Andritz Hydro',
        'Humboldt Wedag',
        'ABB Lummus',
        'Technip',
        'Larsen & Toubro',
        'Alstom Projects',
        'Directorate of Boilers',
        'Controller of Explosives',
        'Ministry of Railways (RDSO)',
        'Bureau Veritas',
        'Bax Counsel',
        'Engineers India Ltd. (EIL)',
        'BARC',
      ],
      workshopMachinery: [
        '1000-Ton Hydraulic Press',
        'Plate Bending Machine (100 mm Thick × 3 m Width)',
        'CNC Profile Cutting (up to 250 mm)',
        'Submerged Arc Welding (SAW) Machines with Rotators',
        'Horizontal Boring Machine',
        'Dedicated Heat Treatment Shop',
        'Industrial Painting & Surface Coating Shop',
      ],
      productRange: [
        'Boilers, Pressure Vessels, LPG Bullets & Horton Spheres',
        'Heavy & Medium Steel Structures and Bridges',
        'Reactors, Distillation Columns & Heat Exchangers',
        'Hydro Plant Distributors, Casings & Housings',
        'Bunkers, Stacks & Towers',
        'Tankages, LPG & Oil Terminals, and Cryogenic Vessels',
        'Electrical Distribution Towers',
        'Cement Kilns & Machinery',
        'Sugar Plant Machinery',
        'Cross-Country Fabricated Pipelines',
      ],
      certifications: [
        {
          standard: 'ISO 9001:2015 (SEFTECH India Pvt. Ltd.)',
          scope:
            'Quality Management System — Cert. No. E8-1621 (IIC / IVCB Europe), Current Issue: May 10, 2025 – May 09, 2028',
        },
        {
          standard: 'Bridge & Roof Co. (India) Ltd. — Certificate of Appreciation',
          scope:
            'Dated June 1, 2024 — Highest Turnover in South Zone for FY 2023-24 (IOCL Lube Oil Project, Chennai)',
        },
        {
          standard: "ASME 'U' & National Board 'R' / HSE Standards",
          scope:
            'Code-compliant pressure vessel fabrication alongside occupational health, safety & environmental management protocols.',
        },
      ],
    },
  },
  {
    slug: 'contact',
    title: 'Contact Us',
    subtitle: 'Mumbai Registered Office',
    heroTitle: 'Start a Project Conversation',
    heroSubtitle:
      'Reach our engineering and project exports team in Mumbai for EPC proposals, tender partnerships, or industrial supply enquiries.',
    heroImage: '/images/projects/seychelles-govt-rooftop.jpg',
    metaTitle: 'Contact Us | SEFTECH India Pvt. Ltd.',
    metaDescription:
      'Contact SEFTECH India Pvt. Ltd. at our Mumbai Registered Office (Andheri East).',
    sections: {},
  },
];

async function seed() {
  console.log('Seeding SEFTECH database with latest brochure data...');

  const passwordHash = await bcrypt.hash(env.adminPassword, 12);
  await prisma.adminUser.upsert({
    where: { email: env.adminEmail.toLowerCase() },
    update: { passwordHash, name: 'SEFTECH Administrator' },
    create: {
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      name: 'SEFTECH Administrator',
      role: 'ADMIN',
    },
  });

  const existingSetting = await prisma.siteSetting.findFirst();
  const settingsData = {
    companyName: 'SEFTECH India Pvt. Ltd.',
    tagline: 'Building beyond boundaries. Engineering beyond expectations.',
    incorporatedYear: 1975,
    address: 'Keytuo Chemicals Compound, Kondivita, Andheri Kurla Road, Mumbai – 400059, India.',
    corporateAddress: null,
    phonePrimary: '+91-8104990021',
    phoneSecondary: '+91-8104990027',
    landline: null,
    fax: '+91-22-28221662',
    email: 'Info@Seftech.In',
    linkedinUrl: 'https://www.linkedin.com/company/seftech-india-pvt-ltd/',
    mapsUrl: 'https://maps.app.goo.gl/Q646sTq7uNgr9KFf7',
    presentationUrl: '/docs/seftech-presentation.pdf',
    footerAbout:
      'For 50 years since 1975, SEFTECH India Pvt. Ltd. has delivered ISO 9001:2015 certified turnkey EPC solutions across Power, Solar, Sugar & Cement Plants, Railways, T&D, and Agro-Processing in India, Africa, and Indian Ocean markets.',
  };

  if (existingSetting) {
    await prisma.siteSetting.update({ where: { id: existingSetting.id }, data: settingsData });
  } else {
    await prisma.siteSetting.create({ data: settingsData });
  }

  for (const page of PAGES) {
    await prisma.pageContent.upsert({
      where: { slug: page.slug },
      update: page,
      create: page,
    });
  }

  for (const svc of SERVICES) {
    await prisma.service.upsert({
      where: { slug: svc.slug },
      update: svc,
      create: svc,
    });
  }

  for (const proj of PROJECTS) {
    const { images, ...projData } = proj;
    const saved = await prisma.project.upsert({
      where: { slug: projData.slug },
      update: projData,
      create: projData,
    });
    if (images?.length) {
      await prisma.projectImage.deleteMany({ where: { projectId: saved.id } });
      await prisma.projectImage.createMany({
        data: images.map((img) => ({ ...img, projectId: saved.id })),
      });
    }
  }

  const existingSugarCount = await prisma.sugarPlantRecord.count();
  if (existingSugarCount === 0) {
    await prisma.sugarPlantRecord.createMany({
      data: SUGAR_PLANTS.map((r, idx) => ({ ...r, displayOrder: idx + 1 })),
    });
  }

  const navCount = await prisma.navigationItem.count();
  if (navCount === 0) {
    await prisma.navigationItem.createMany({
      data: [
        { label: 'Home', path: '/', location: 'HEADER', displayOrder: 1 },
        { label: 'About Us', path: '/about', location: 'HEADER', displayOrder: 2 },
        { label: 'Services', path: '/services', location: 'HEADER', displayOrder: 3 },
        { label: 'Projects', path: '/projects', location: 'HEADER', displayOrder: 4 },
        { label: 'Infrastructure', path: '/infrastructure', location: 'HEADER', displayOrder: 5 },
        { label: 'Contact Us', path: '/contact', location: 'HEADER', displayOrder: 6 },
      ],
    });
  }

  console.log('Seed completed successfully.');
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
