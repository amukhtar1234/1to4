export const site = {
  name: '1 TO 4 LIMITED', short: '1 to 4 Limited',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://1to4.ng',
  tagline: 'Technology • Innovation • Enterprise',
  slogan: 'Slowly but surely, In Shaa Allah.',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '2347060486000',
  phones: [['+234 706 048 6000', '+2347060486000'], ['0803 923 7791', '+2348039237791']],
  email: process.env.NEXT_PUBLIC_EMAIL || '',
  location: 'Kano, Nigeria',
};
export const wa = (t) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t)}`;

export const nav = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Solutions', '/solutions'], ['Our Work', '/portfolio'], ['Industries', '/industries'], ['Team', '/team']];

export const actions = [
  { label: 'Request a website', msg: "Hello 1 to 4 Limited, I'd like to request a website for my business." },
  { label: 'Discuss a business system', msg: "Hello 1 to 4 Limited, I'd like to discuss a business-management system (POS / inventory / operations)." },
  { label: 'Request a demo', msg: "Hello 1 to 4 Limited, I'd like to see a software demonstration." },
  { label: 'Book an IT consultation', msg: "Hello 1 to 4 Limited, I'd like to arrange an IT consultation." },
];

export const stats = [[7, '+', 'Projects delivered'], [10, '+', 'Team members'], [4, '+', 'Business lines'], [8, '', 'Sectors served']];

export const sectors = ['Retail & Wholesale', 'Textiles', 'Agriculture', 'Education', 'Real Estate', 'Government', 'Health & Pharmacy', 'Energy & Corporate Supply', 'ICT Infrastructure', 'AI & Research'];

export const services = [
  { id: 'business-software', n: '01', icon: '⚙', title: 'Business Software & Management Systems', text: 'Systems that run the daily operations of a trading, retail or service business, built around how you actually work.',
    items: ['POS and retail management', 'Inventory and stock management', 'Wholesale and trading management', 'Business administration systems', 'Custom operational software'] },
  { id: 'websites', n: '02', icon: '◧', title: 'Website Development & Digital Platforms', text: 'Professional websites and storefronts that present your business clearly and bring in enquiries and orders.',
    items: ['Professional business websites', 'Dynamic websites and catalogues you can update yourself', 'Digital storefronts and e-commerce', 'Custom web applications', 'Website maintenance and optimisation'] },
  { id: 'custom-software', n: '03', icon: '</>', title: 'Custom Software Development', text: 'When off-the-shelf software does not fit, we analyse the problem and build the right tool, including AI and data-driven systems.',
    items: ['Requirements analysis', 'System design and architecture', 'Database-driven applications', 'Tailored business automation', 'AI and data-driven systems'] },
  { id: 'consulting', n: '04', icon: '◈', title: 'IT Consulting & Digital Transformation', text: 'Practical advice and hands-on implementation for organisations moving from paper and spreadsheets to dependable systems.',
    items: ['IT consulting and technology advisory', 'Business process analysis', 'Technology implementation', 'Technical support, partnerships and training'] },
];
export const groupLines = [
  { id: 'ict', icon: '🖥', title: 'ICT Infrastructure', text: 'Complete ICT environments, supplied, installed and configured by our own team: computer labs, LAN/WLAN networks, cabling and long-term IT service partnerships. Our School of Hygiene lab is the benchmark.' },
  { id: 'hardware', icon: '📦', title: 'Hardware & Device Supply', text: 'Computers, laptops and smartphones for individuals and bulk institutional orders, sourced through procurement contacts in Lagos and across Nigeria. We have delivered 50+ units in a single contract. E-commerce is launching.' },
  { id: 'agric', icon: '🌾', title: 'Agricultural Consultancy', text: 'Field-grounded farm assessment and planning, agribusiness supervision, Halal produce research and advisory, and scoping reports for investors, led by a consultant with an MSc and an active PhD in agricultural extension.' },
  { id: 'enterprise', icon: '🏢', title: 'Enterprise Operations', text: 'Three physical business units under the group: a Computer Business Centre, a Medicines & Health Commodities Store and a Drinks Retail Outlet, each serving a real community need.' },
];

export const solutions = [
  { title: 'POS & Retail Management', who: 'Shops, pharmacies, kiosks, multi-branch retail', text: 'Fast point of sale, receipts, daily sales reports and cashier accountability.' },
  { title: 'Inventory & Stock Control', who: 'Any business holding stock', text: 'Know what you have, what is selling and what to reorder, across stores or branches.' },
  { title: 'Wholesale & Trading Management', who: 'Distributors, traders, textile and fertilizer merchants', text: 'Customer accounts, credit and payments, bulk pricing and supplier records in one place.' },
  { title: 'Business Administration Systems', who: 'Offices, institutions, property managers', text: 'Records, receipts, staff and tenant management with clear reporting for decision makers.' },
  { title: 'Custom Operational Software', who: 'Businesses with a workflow no package fits', text: 'Tailored tools designed from your process, built and supported by the same team.' },
  { title: 'AI & Data Systems', who: 'Research, agriculture, planning teams', text: 'Applied machine-learning tools such as our rainfall prediction system, built to inform real decisions.' },
];

// status: Completed | Ongoing | In development | Planned
export const work = [
  { cat: 'Institutional & Government', title: 'School Portal', client: 'Kano State College of Health Sciences & Technology (School of Hygiene)', status: 'Completed', text: 'A complete institutional web portal covering administration, information management and staff/student access.', tags: ['Web portal', 'Education'] },
  { cat: 'Institutional & Government', title: 'ICT Laboratory Deployment', client: 'School of Hygiene, Kano State', status: 'Completed', text: 'Supplied, installed and fully networked the ICT laboratory as official IT service provider, end to end.', tags: ['Networking', 'Hardware'] },
  { cat: 'Institutional & Government', title: 'Digital Platform, Speaker’s Office', client: 'Office of the Speaker, Nigeria House of Representatives', status: 'Completed', text: 'Designed and developed a digital platform for the Speaker’s Office. Delivered in full; not currently in public deployment.', tags: ['Platform', 'Government'] },
  { cat: 'Commercial & Client', title: 'Bulk Computer Procurement & Supply', client: 'Petroleum sector company', status: 'Completed', text: 'Procured and delivered 50 computers through our Lagos supplier network, with competitive pricing at volume.', tags: ['Procurement', 'Bulk supply'] },
  { cat: 'Commercial & Client', title: 'Real Estate Receipt & Tenant Management', client: 'Private client', status: 'Ongoing', text: 'Lease tracking, tenant records, payment receipts and management reporting, in active development.', tags: ['Real estate', 'Enterprise system'] },
  { cat: 'Commercial & Client', title: 'Dynamic Catalogue & Business Websites', client: 'Commercial clients', status: 'Completed', text: 'Product catalogue and company websites where owners update products and prices without a developer.', tags: ['Websites', 'Catalogues'] },
  { cat: 'Business Systems', title: 'Fertilizer Business Management & POS', client: 'Fertilizer trading', status: 'In development', text: 'Sales, stock and customer-credit management for a fertilizer trading business.', tags: ['POS', 'Wholesale'] },
  { cat: 'Business Systems', title: 'Textile Retail & Wholesale Management', client: 'Textile trading', status: 'In development', text: 'Stock, pricing, sales and customer records for textile retail and wholesale.', tags: ['Inventory', 'Textiles'] },
  { cat: 'Research & Internal', title: 'Rainfall Prediction AI System', client: 'Internal research', status: 'Completed', text: 'A machine-learning model that forecasts rainfall patterns, showing our applied AI capability.', tags: ['AI / ML', 'Data science'] },
  { cat: 'Research & Internal', title: 'E-Commerce Platform', client: '1 to 4 Limited', status: 'In development', text: 'Company e-commerce channel for hardware and smartphones, launching soon.', tags: ['E-commerce', 'Retail'] },
  { cat: 'Research & Internal', title: 'Farm & Property Management', client: 'Future solution', status: 'Planned', text: 'Planned tools for farm operations and property portfolios.', tags: ['Agritech', 'Property'] },
];

export const industries = [
  ['Retail & Wholesale', 'POS, stock control and credit management for shops, distributors and traders.'],
  ['Textiles & Fashion', 'Catalogues, stock and wholesale management for fabric and clothing businesses.'],
  ['Agriculture & Agribusiness', 'Input-supplier systems, farm advisory, supervision and Halal produce research.'],
  ['Education & Institutions', 'Portals and ICT labs for schools and training institutions.'],
  ['Real Estate & Property', 'Tenant, lease and receipt management for owners and managers.'],
  ['Government & Public Sector', 'Digital platforms and information systems for public offices.'],
  ['Health & Pharmacy', 'Stock and point-of-sale for pharmacies and health-commodity stores, which we also operate.'],
  ['Energy & Corporate Supply', 'Bulk hardware procurement and delivery for corporate clients.'],
];

export const team = [
  { group: 'Leadership', people: [
    { ini: 'AM', name: 'Abdullahi Mukhtar', role: 'Founder & Managing Director', bio: 'IT entrepreneur and the founding force behind 1 to 4 Limited. Technical lead on all major institutional projects, with farm-management experience since 2012, supervisory roles at Da Al Halal Maidabino Farms in Katsina and Jigawa State field scoping in 2024.', tags: ['Software', 'ICT Infrastructure', 'Procurement', 'Agric Advisory'] },
    { ini: 'AA', name: 'Abdul’aziz Aminu', role: 'Director (Designate), Technology & Partnerships', bio: 'IT professional and co-deliverer of the School of Hygiene projects. Holds a Master’s degree earned in India and is affiliated with Northwest University, Kano, linking academia and industry.', tags: ['IT Systems', 'Institutional Projects', 'Partnerships'] },
  ] },
  { group: 'Operations & Development', people: [
    { ini: 'FI', name: 'Fahad Ibrahim', role: 'Business Operations Manager', bio: 'Computer Science graduate managing the Computer Business Centre and supervising the Drinks Retail Outlet, expanding into hardware, smartphone sales and software.', tags: ['Operations', 'Hardware Sales'] },
    { ini: 'AM', name: 'Amina Mukhtar', role: 'Software Developer & Research Associate', bio: 'Computer Science graduate of Bayero University, Kano. Co-developer of the Rainfall Prediction System and active contributor to software and research projects.', tags: ['Software', 'AI / ML', 'Research'] },
    { ini: 'RD', name: 'Radiography Graduate', role: 'Technology & Systems Associate', bio: 'Radiography background with substantial practical expertise in computer systems and software, valuable in health-adjacent technology projects.', tags: ['Software', 'Systems', 'Health Tech'] },
  ] },
  { group: 'Advisory & Partners', people: [
    { ini: 'AbM', name: 'Abubakar Mukhtar', role: 'Senior Technical Advisor, Abuja', bio: 'IT graduate and senior technical partner based in Abuja. Key partner in the 50-computer petroleum company procurement, connecting our northern operations to federal and Abuja opportunities.', tags: ['IT', 'Procurement', 'Business Development'] },
    { ini: 'AC', name: 'Agricultural Consultant', role: 'Agricultural Consultancy Lead', bio: 'Specialist in agricultural extension with a Master’s degree and an active PhD candidacy, lecturing at a Sokoto-based tertiary institution. Leads our advisory, supervision and field consultancy.', tags: ['Agric Extension', 'MSc / PhD'] },
  ] },
  { group: 'Enterprise Operations', people: [
    { ini: 'MA', name: 'Maryam Aliyu Abdullahi', role: 'Medicines Store, Operations', bio: 'Manages daily operations of our health commodities outlet: availability, compliance and customer service.', tags: ['Health Commodities', 'Retail'] },
    { ini: 'KM', name: 'Khadija Muhammad', role: 'Medicines Store, Operations', bio: 'Co-manages the health commodities store with a focus on service quality, stock and customer relations.', tags: ['Health Commodities', 'Retail'] },
    { ini: 'AS', name: 'Abdulaziz Sunusi', role: 'Drinks Store, Operations', bio: 'Manages our drinks and provisions outlet: daily operations, stock and customer service.', tags: ['Retail', 'Operations'] },
  ] },
  { group: 'Junior Pipeline', people: [
    { ini: 'AbM', name: 'Abdurrahman Mukhtar', role: 'Software Engineering student, BUK', bio: 'Reading Software Engineering at Bayero University, Kano, and being developed for future technical roles at the company.', tags: ['Software Engineering'] },
  ] },
];

export const rotating = ['retail', 'agriculture', 'education', 'government', 'real estate', 'health', 'every business'];
export const shortNames = { 'business-software': 'Business Systems', websites: 'Websites & Platforms', 'custom-software': 'Custom Software', consulting: 'IT Consulting' };
export const faqs = [
  ['What do you need from us to get started?', 'Just a conversation about your business: what you sell, how you record sales and stock today, and what is going wrong. We then propose a clear scope before any work begins.'],
  ['Can you build a system around how my business actually works?', 'Yes. Our custom operational software starts from your own process, whether that is a shop, a wholesale operation, a pharmacy or an institution, not from a generic template.'],
  ['Can I update my website myself?', 'For catalogue and business sites we build, yes. We set up dynamic sites where the owner can change products, prices and content without calling a developer.'],
  ['Do you provide support and training after launch?', 'Yes. Technical support, maintenance and training for your team are part of our IT consulting and software services, so the system keeps working after handover.'],
  ['Do you only work in Kano?', 'We are based in Kano and work with businesses and institutions across Northern Nigeria and neighbouring markets. Software and websites can be delivered remotely; infrastructure work is done on site.'],
  ['How can I see a demonstration?', 'Message us on WhatsApp or call, tell us your type of business, and we will arrange a walkthrough of the most relevant system.'],
];

export const showcase = [
  { label: 'POS & Retail', title: 'Point of sale that balances at closing time', tags: ['Fast checkout', 'Receipts', 'Daily sales reports', 'Cashier accountability'] },
  { label: 'Inventory', title: 'Know what you have and what to reorder', tags: ['Stock levels', 'Multi-branch', 'Reorder visibility'] },
  { label: 'Wholesale & Trading', title: 'Credit, bulk pricing and suppliers in one place', tags: ['Customer accounts', 'Bulk pricing', 'Supplier records'] },
  { label: 'Websites & Catalogues', title: 'Sites the owner can update without a developer', tags: ['Catalogues', 'Owner-editable', 'Storefronts', 'SEO-ready'] },
];
export const chapters = [
  ['01 · Today', 'Most businesses still run on paper, spreadsheets and memory.'],
  ['02 · The shift', 'One system that knows your stock, sales and customers.'],
  ['03 · The result', 'Decisions made on facts, not guesses. Built in Nigeria, by 1 to 4.'],
];
export const layers = [
  ['01', 'Software layer', 'Business systems, websites, custom software and AI tools.'],
  ['02', 'Infrastructure layer', 'Networks, ICT labs, hardware and device supply, IT service.'],
  ['03', 'Advisory layer', 'IT consulting, process analysis and agricultural consultancy.'],
  ['04', 'Operations layer', 'Computer business centre, medicines store and drinks outlet.'],
];
export const trusted = ['Kano State College of Health Sciences & Technology', 'Office of the Speaker, House of Representatives', 'Petroleum sector company', 'Abdulgeee Textiles'];

export const ventures = [
  {
    id: 'abdulgeee',
    name: 'Abdulgeee Textiles',
    tagline: 'Wholesale & Bespoke Textiles — Kantin Kwari Market, Kano',
    url: 'https://abdulgeee-textiles.web.app',
    thumb: '/ventures/abdulgeee-live.png',
    description: 'Live e-commerce storefront with product catalogue, WhatsApp enquiry, and Firebase admin — built and hosted by 1 to 4 Limited.',
    tags: ['E-commerce', 'Catalogue', 'WhatsApp', 'Firebase'],
  },
  {
    id: 'lahloh',
    name: 'Lahloh Dynamic',
    tagline: 'Dynamic Business Solutions — Kano, Nigeria',
    url: 'https://lahloh-dynamic.web.app',
    thumb: '/ventures/lahloh-live.png',
    description: 'Dynamic web platform with real-time data, built and hosted by 1 to 4 Limited.',
    tags: ['Web Platform', 'Real-time', 'Firebase'],
  },
  {
    id: 'aztextiles',
    name: 'AZ Textiles',
    tagline: 'Lace, Wool & Brocade — Kano, Nigeria',
    url: 'https://aztextiles1.web.app',
    thumb: '/ventures/aztextiles-live.png',
    description: 'E-commerce showcase for premium textiles — lace, wool, and brocade collections.',
    tags: ['E-commerce', 'Textiles', 'Catalogue'],
  },
  {
    id: 'shafawali',
    name: 'Shafa Wali',
    tagline: 'Digital Services — Kano, Nigeria',
    url: 'https://shafawali.web.app',
    thumb: '/ventures/shafawali-live.png',
    description: 'Digital services platform built and hosted by 1 to 4 Limited.',
    tags: ['Web Platform', 'Services'],
  },
  {
    id: 'flt-deco',
    name: 'Dan Magouza Déco',
    tagline: 'Catalogue plafond acoustique 2026 — Spécialiste en décoration d\'intérieur',
    url: 'https://flt-deco-top-dynamic.web.app',
    thumb: '/ventures/flt-deco-live.png',
    description: 'Acoustic ceiling catalogue and interior decoration specialist.',
    tags: ['Catalogue', 'Interior Design', 'Acoustic Ceiling'],
  },
  {
    id: 'jumbojets',
    name: 'Jumbo Jets',
    tagline: 'Private Jet Leasing — Kano, Nigeria',
    url: 'https://jumbo-jet-leasing.web.app',
    thumb: '/ventures/jumbojets-live.png',
    description: 'Private jet leasing services.',
    tags: ['Aviation', 'Leasing'],
  },
];
