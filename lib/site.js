export const site = {
  name: '1 TO 4 LIMITED', short: '1 to 4 Limited',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.1to4.ng',
  tagline: 'Technology â€¢ Innovation â€¢ Enterprise',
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
  { id: 'business-software', n: '01', icon: 'âš™', title: 'Business Software & Management Systems', text: 'Systems that run the daily operations of a trading, retail or service business, built around how you actually work.',
    items: ['POS and retail management', 'Inventory and stock management', 'Wholesale and trading management', 'Business administration systems', 'Custom operational software'] },
  { id: 'websites', n: '02', icon: 'â—§', title: 'Website Development & Digital Platforms', text: 'Professional websites and storefronts that present your business clearly and bring in enquiries and orders.',
    items: ['Professional business websites', 'Dynamic websites and catalogues you can update yourself', 'Digital storefronts and e-commerce', 'Custom web applications', 'Website maintenance and optimisation'] },
  { id: 'custom-software', n: '03', icon: '</>', title: 'Custom Software Development', text: 'When off-the-shelf software does not fit, we analyse the problem and build the right tool, including AI and data-driven systems.',
    items: ['Requirements analysis', 'System design and architecture', 'Database-driven applications', 'Tailored business automation', 'AI and data-driven systems'] },
  { id: 'consulting', n: '04', icon: 'â—ˆ', title: 'IT Consulting & Digital Transformation', text: 'Practical advice and hands-on implementation for organisations moving from paper and spreadsheets to dependable systems.',
    items: ['IT consulting and technology advisory', 'Business process analysis', 'Technology implementation', 'Technical support, partnerships and training'] },
];
export const groupLines = [
  { id: 'ict', icon: 'ðŸ–¥', title: 'ICT Infrastructure', text: 'Complete ICT environments, supplied, installed and configured by our own team: computer labs, LAN/WLAN networks, cabling and long-term IT service partnerships. Our School of Hygiene lab is the benchmark.' },
  { id: 'hardware', icon: 'ðŸ“¦', title: 'Hardware & Device Supply', text: 'Computers, laptops and smartphones for individuals and bulk institutional orders, sourced through procurement contacts in Lagos and across Nigeria. We have delivered 50+ units in a single contract. E-commerce is launching.' },
  { id: 'agric', icon: 'ðŸŒ¾', title: 'Agricultural Consultancy', text: 'Field-grounded farm assessment and planning, agribusiness supervision, Halal produce research and advisory, and scoping reports for investors, led by a consultant with an MSc and an active PhD in agricultural extension.' },
  { id: 'enterprise', icon: 'ðŸ¢', title: 'Enterprise Operations', text: 'Three physical business units under the group: a Computer Business Centre, a Medicines & Health Commodities Store and a Drinks Retail Outlet, each serving a real community need.' },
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
  { cat: 'Institutional & Government', title: 'Digital Platform, Speakerâ€™s Office', client: 'Office of the Speaker, Nigeria House of Representatives', status: 'Completed', text: 'Designed and developed a digital platform for the Speakerâ€™s Office. Delivered in full; not currently in public deployment.', tags: ['Platform', 'Government'] },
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
    { ini: 'AM', name: 'Abdullahi Mukhtar', role: 'Founder & Managing Director', bio: 'Abdullahi Mukhtar provides the strategic, technical and operational leadership behind 1 to 4 Limited. With a background in Computer Science and practical experience in software development, systems analysis and IT infrastructure, he leads the company\u2019s technology direction, solution development and project delivery.\n\nHis experience spans business management systems, software and digital platforms, technology implementation, IT operations and organisational problem-solving. He combines technical thinking with business management to translate operational requirements into practical, scalable technology solutions.', tags: ['Software & Systems Development', 'Systems Analysis & Design', 'IT Infrastructure', 'Business Technology Management', 'Technical Project Leadership', 'Digital Transformation', 'Business Operations & Strategy'] },
    { ini: 'AA', name: 'Abdul\u2019aziz Aminu', role: 'Director (Designate), Technology & Engineering', bio: 'Abdul\u2019aziz Aminu is a versatile IT professional and full-stack developer with practical capabilities in software development, systems implementation and network infrastructure. He contributes to the company\u2019s engineering activities, technical execution and delivery of software and IT solutions.\n\nHis work combines programming, technical problem-solving and infrastructure knowledge, making him an important contributor to the company\u2019s software engineering and technology delivery capabilities.', tags: ['Full-Stack Development', 'Software Engineering', 'Web Application Development', 'Network Infrastructure', 'Systems Implementation', 'IT Solutions & Integration'] },
  ] },
  { group: 'Software Engineering & Technology', people: [
    { ini: 'AM', name: 'Amina Mukhtar', role: 'Software Developer & Research Associate', bio: 'Amina Mukhtar is a Computer Science graduate of Bayero University, Kano, with interests and practical experience in software development and applied computing research. She contributed to the development of a rainfall prediction system and participates in software and technology research initiatives.\n\nIn addition to her technical background, she has practical entrepreneurial experience in product-based business operations, bringing an understanding of customer needs, commercial processes and digital business opportunities.', tags: ['Software Development', 'Applied Research', 'AI & Machine Learning Applications', 'Data-Driven Solutions', 'Digital Product Development', 'Entrepreneurship & Business Operations'] },
    { ini: 'RD', name: 'Ridwan', role: 'Technology & Systems Associate', bio: 'Ridwan brings an interdisciplinary background in Radiography and practical experience with computer systems and software. His understanding of health-related environments, combined with his technical capabilities, contributes to the company\u2019s work involving digital systems and technology solutions.\n\nHis background provides a useful connection between technology and specialised professional environments, particularly where digital solutions intersect with healthcare.', tags: ['Computer Systems', 'Digital Technology', 'Health Technology', 'Systems Support', 'Technology Applications'] },
  ] },
  { group: 'Business Operations & Client Solutions', people: [
    { ini: 'FI', name: 'Fahad Ibrahim', role: 'Business Operations Manager', bio: 'Fahad Ibrahim is a Computer Science graduate responsible for business operations and operational coordination. He plays an important role in client engagement, business development, customer requirements and the coordination of technology-related services.\n\nHis responsibilities also involve hardware and device solutions, service workflows and helping turn business enquiries into practical service opportunities. His dedication and understanding of the company\u2019s operations make him an important part of its commercial and delivery activities.', tags: ['Business Operations', 'Client Relations', 'Business Development', 'Hardware & Device Solutions', 'Service Delivery', 'Operational Coordination'] },
    { ini: 'SA', name: 'Said Alhaji', role: 'IT & Business Development Associate', bio: 'Yusuf Said Alhaji is a Computer Science graduate who has completed his National Youth Service. He contributes to the company\u2019s technology services and business development activities, supporting client engagement, technology requirements and the coordination of IT-related solutions.\n\nHis role combines technical understanding with business-facing responsibilities, helping connect prospective clients with appropriate technology services while supporting operational execution.', tags: ['Computer Science', 'IT Service Coordination', 'Client Solutions', 'Business Development', 'Technology Support', 'Operational Coordination'] },
  ] },
  { group: 'Technical Advisory & Partnerships', people: [
    { ini: 'AbM', name: 'Abubakar Mukhtar', role: 'Senior Technical Advisor \u2014 Abuja', bio: 'Abubakar Mukhtar is an IT graduate and technical partner supporting the company\u2019s technology procurement, project coordination and business development activities.\n\nHe has contributed to significant computing equipment supply engagements and helps strengthen the company\u2019s connections with institutional and private-sector opportunities, particularly across Abuja and the wider business environment.', tags: ['IT Advisory', 'Technology Procurement', 'Computing Infrastructure', 'Project Coordination', 'Enterprise Engagement', 'Business Development'] },
    { ini: 'MB', name: 'Mohammed Bello', role: 'Agricultural Domain Advisor', bio: 'Mohammed Bello is an agricultural specialist with a postgraduate background in Agricultural Extension and is currently pursuing doctoral research. He also has tertiary-level teaching experience and practical knowledge of agricultural extension, field operations and research.\n\nHe contributes specialised domain knowledge to projects and advisory engagements where agricultural expertise, operational processes and technology intersect.', tags: ['Agricultural Extension', 'Field Research', 'Technical Advisory', 'Agricultural Operations', 'Research & Development'] },
  ] },
  { group: 'Enterprise & Retail Operations', people: [
    { ini: 'MA', name: 'Maryam Aliyu Abdullahi', role: 'Health Commodities Operations Associate', bio: 'Maryam supports the daily coordination of health commodities operations, with responsibilities involving inventory management, product availability, customer engagement and service delivery.', tags: ['Inventory Operations', 'Retail Management', 'Customer Relations', 'Operational Coordination'] },
    { ini: 'AH', name: 'Aisha Haruna', role: 'Health Commodities Operations Associate', bio: 'Aisha contributes to the coordination of health commodities operations, supporting inventory control, customer service and day-to-day business processes. Her role helps maintain organised operations and consistent customer experiences.', tags: ['Inventory Coordination', 'Retail Operations', 'Customer Service', 'Business Operations'] },
    { ini: 'YU', name: 'Yusuf Usman Suleiman', role: 'Enterprise Operations Associate', bio: 'Yusuf Usman Suleiman supports the company\u2019s enterprise operations, with responsibilities involving inventory coordination, customer relations and routine operational management. He contributes to efficient business processes and reliable service delivery.', tags: ['Enterprise Operations', 'Inventory Management', 'Customer Relations', 'Operational Coordination'] },
  ] },
  { group: 'Emerging Technical Talent', people: [
    { ini: 'AbM', name: 'Abdurrahman Mukhtar', role: 'Software Engineering Trainee', bio: 'Abdurrahman Mukhtar is a Software Engineering student at Bayero University, Kano, developing his knowledge of programming, software engineering principles and systems development.\n\nHe represents the company\u2019s commitment to developing technical talent and creating opportunities for the next generation of software professionals.', tags: ['Software Engineering', 'Programming', 'Systems Development', 'Technical Learning'] },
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
  ['01 Â· Today', 'Most businesses still run on paper, spreadsheets and memory.'],
  ['02 Â· The shift', 'One system that knows your stock, sales and customers.'],
  ['03 Â· The result', 'Decisions made on facts, not guesses. Built in Nigeria, by 1 to 4.'],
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
    tagline: 'Wholesale & Bespoke Textiles â€” Kantin Kwari Market, Kano',
    url: 'https://abdulgeee-textiles.web.app',
    thumb: '/ventures/abdulgeee-live.png',
    description: 'Live e-commerce storefront with product catalogue, WhatsApp enquiry, and Firebase admin â€” built and hosted by 1 to 4 Limited.',
    tags: ['E-commerce', 'Catalogue', 'WhatsApp', 'Firebase'],
  },
  {
    id: 'lahloh',
    name: 'Lahloh Dynamic',
    tagline: 'Dynamic Business Solutions â€” Kano, Nigeria',
    url: 'https://lahloh-dynamic.web.app',
    thumb: '/ventures/lahloh-live.png',
    description: 'Dynamic web platform with real-time data, built and hosted by 1 to 4 Limited.',
    tags: ['Web Platform', 'Real-time', 'Firebase'],
  },
  {
    id: 'aztextiles',
    name: 'AZ Textiles',
    tagline: 'Lace, Wool & Brocade â€” Kano, Nigeria',
    url: 'https://aztextiles1.web.app',
    thumb: '/ventures/aztextiles-live.png',
    description: 'E-commerce showcase for premium textiles â€” lace, wool, and brocade collections.',
    tags: ['E-commerce', 'Textiles', 'Catalogue'],
  },
  {
    id: 'shafawali',
    name: 'Shafa Wali',
    tagline: 'Digital Services â€” Kano, Nigeria',
    url: 'https://shafawali.web.app',
    thumb: '/ventures/shafawali-live.png',
    description: 'Digital services platform built and hosted by 1 to 4 Limited.',
    tags: ['Web Platform', 'Services'],
  },
  {
    id: 'flt-deco',
    name: 'Dan Magouza DÃ©co',
    tagline: 'Catalogue plafond acoustique 2026 â€” SpÃ©cialiste en dÃ©coration d\'intÃ©rieur',
    url: 'https://flt-deco-top-dynamic.web.app',
    thumb: '/ventures/flt-deco-live.png',
    description: 'Acoustic ceiling catalogue and interior decoration specialist.',
    tags: ['Catalogue', 'Interior Design', 'Acoustic Ceiling'],
  },
  {
    id: 'jumbojets',
    name: 'Jumbo Jets',
    tagline: 'Private Jet Leasing â€” Kano, Nigeria',
    url: 'https://jumbo-jet-leasing.web.app',
    thumb: '/ventures/jumbojets-live.png',
    description: 'Private jet leasing services.',
    tags: ['Aviation', 'Leasing'],
  },
];

