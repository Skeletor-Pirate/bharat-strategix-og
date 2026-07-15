/* app.js — Bharat Strategix Industries Site */

const INDUSTRIES = [
  {
    icon:"🏛️", index:"01",
    title:"Government, Public Policy & Governance",
    subtitle:"Building agile, transparent, citizen-centric and technology-enabled governance systems.",
    tags:["Central Government Ministries","State Governments","District Administrations","Municipal Corporations","Smart Cities Missions","Public Sector Enterprises (PSUs)","Development Authorities","Regulatory Bodies","International Development Organizations","Multilateral Institutions","Governance Reforms","Public Service Delivery Systems","Digital Governance Platforms","E-Governance Programs","Mission Mode Projects"]
  },
  {
    icon:"🎓", index:"02",
    title:"Education, Skill Development & Human Capital",
    subtitle:"Creating future-ready learning ecosystems and workforce transformation strategies.",
    tags:["School Education","Higher Education","Universities & Colleges","Technical Education","Engineering Institutions","Polytechnics","Research Institutions","Skill Development Missions","Digital Learning Platforms","EdTech Ecosystems","STEM Education","Teacher Capacity Building","Employability Programs","Corporate Learning & Leadership Development","Workforce Transformation"]
  },
  {
    icon:"🌾", index:"03",
    title:"Agriculture, Food Systems & Rural Economy",
    subtitle:"Transforming agriculture into a technology-driven, market-linked, globally competitive sector.",
    tags:["Agriculture & Agribusiness","Precision Agriculture","Agri-Tech Platforms","Organic Agriculture","Food Processing","Food Parks","Horticulture","Dairy Development","Fisheries & Aquaculture","Animal Husbandry","Farmer Producer Organizations (FPOs)","Agri Supply Chains","Cold Chain Infrastructure","Agri Exports","Rural Livelihoods","Rural Infrastructure"]
  },
  {
    icon:"🍽️", index:"04",
    title:"Food, Beverage & FMCG",
    subtitle:"Driving innovation, operational excellence, and market expansion in consumer sectors.",
    tags:["Food Processing Industries","Packaged Foods","Beverage Industry","Dairy Products","Nutraceuticals","Consumer Goods","Retail Food Chains","Food Logistics","Export-Oriented Food Businesses","Food Safety & Compliance"]
  },
  {
    icon:"🤝", index:"05",
    title:"Tribal Affairs, Social Development & Inclusive Growth",
    subtitle:"Designing transformational programs for inclusive and equitable development.",
    tags:["Tribal Development","Social Justice Programs","Women Empowerment","Child Welfare","Minority Development","Community Development","Indigenous Knowledge Systems","Traditional Healthcare Practices","Aspirational Districts","Livelihood Promotion","Cultural Preservation","SDG Implementation","Social Impact Programs"]
  },
  {
    icon:"🏥", index:"06",
    title:"Healthcare, Life Sciences & Bioeconomy",
    subtitle:"Strengthening healthcare systems and advancing life sciences innovation.",
    tags:["Hospitals & Healthcare Networks","Medical Colleges","Public Health Systems","Telemedicine","Digital Health Platforms","Pharmaceuticals","Biotechnology","Medical Devices","Diagnostics","Health Insurance","Healthcare Infrastructure","Precision Medicine","Bioeconomy Initiatives"]
  },
  {
    icon:"⚡", index:"07",
    title:"Power, Energy & Utilities",
    subtitle:"Supporting energy security, sustainability, and industrial growth.",
    tags:["Thermal Power","Renewable Energy","Solar Energy","Wind Energy","Hydro Power","Nuclear Energy","Green Hydrogen","Energy Storage Systems","Smart Grids","Transmission & Distribution","Utility Modernization","Transformers & Electrical Equipment","Energy Efficiency Programs"]
  },
  {
    icon:"🏭", index:"08",
    title:"Manufacturing, Industrial Transformation & Industry 4.0",
    subtitle:"Accelerating industrial competitiveness and operational excellence.",
    tags:["Steel & Metals","Engineering Industries","Heavy Manufacturing","Industrial Machinery","Industrial Automation","Smart Manufacturing","Industry 4.0","Robotics","Process Industries","Electrical Equipment","Transformer Manufacturing","Industrial Parks & Clusters"]
  },
  {
    icon:"⛏️", index:"09",
    title:"Mining, Minerals & Resource Security",
    subtitle:"Enabling responsible mining and strategic mineral development.",
    tags:["Coal Mining","Iron Ore","Bauxite","Limestone","Rare Earth Elements","Critical Minerals","Titanium Minerals","Zircon & Zirconia","Strategic Minerals","Mineral Processing","Beneficiation Plants","Resource Mapping","Mine Digitization","Mining Infrastructure"]
  },
  {
    icon:"💾", index:"10",
    title:"Semiconductors, Electronics & Advanced Materials",
    subtitle:"Supporting India's technology and manufacturing ambitions.",
    tags:["Semiconductor Manufacturing","Chip Design Ecosystems","Electronics Manufacturing","PCB Manufacturing","Advanced Materials","Specialty Chemicals","Electronic Components","Display Technologies","Industrial Electronics","Electronics Supply Chains"]
  },
  {
    icon:"💻", index:"11",
    title:"Information Technology, Digital & Emerging Technologies",
    subtitle:"Enabling digital enterprises and intelligent governments.",
    tags:["Enterprise Technology","ERP Solutions","Cloud Computing","Cybersecurity","Data Analytics","Blockchain","IoT Platforms","Digital Public Infrastructure","Software Product Development","SaaS Platforms","ITES & BPO Services"]
  },
  {
    icon:"🤖", index:"12",
    title:"Artificial Intelligence & Deep Technologies",
    subtitle:"Building intelligent organizations powered by data and automation.",
    tags:["Generative AI","Machine Learning","AI Products","Conversational AI","Intelligent Automation","Computer Vision","Predictive Analytics","AI for Governance","AI for Education","AI for Healthcare","AI for Manufacturing","AI for Agriculture","Digital Twins"]
  },
  {
    icon:"🏙️", index:"13",
    title:"Infrastructure, Urban Development & Smart Cities",
    subtitle:"Creating resilient, sustainable and future-ready infrastructure.",
    tags:["Roads & Highways","Railways","Metro Rail Systems","Airports","Ports","Industrial Corridors","Logistics Parks","Urban Infrastructure","Water Supply Systems","Sanitation Projects","Housing Projects","Smart Cities","Urban Mobility Solutions"]
  },
  {
    icon:"🚛", index:"14",
    title:"Transportation, Logistics & Supply Chain",
    subtitle:"Optimizing movement of goods, services, and people.",
    tags:["Multi-Modal Logistics","Warehousing","Freight Corridors","Inland Waterways","Maritime Logistics","Aviation Logistics","Supply Chain Transformation","E-Commerce Logistics","Last-Mile Delivery Systems"]
  },
  {
    icon:"🚗", index:"15",
    title:"Electric Mobility, Automotive & Clean Transportation",
    subtitle:"Accelerating sustainable mobility ecosystems.",
    tags:["Electric Vehicles","EV Manufacturing","Battery Technologies","Charging Infrastructure","Hydrogen Mobility","Fleet Electrification","Automotive Components","Sustainable Transportation Systems"]
  },
  {
    icon:"🏦", index:"16",
    title:"Financial Services, Banking & Investments",
    subtitle:"Creating value through capital, innovation and financial transformation.",
    tags:["Banking","NBFCs","Insurance","Capital Markets","Venture Capital","Private Equity","Sovereign Funds","Impact Investing","Project Financing","Investment Promotion","Transaction Advisory","Fund Structuring"]
  },
  {
    icon:"🚀", index:"17",
    title:"Startups, Innovation & Entrepreneurship",
    subtitle:"Building innovation-led economies and future enterprises.",
    tags:["Startup Ecosystems","Incubators","Accelerators","Innovation Hubs","Technology Commercialization","Technology Transfer","Entrepreneurship Development","Startup Funding Support","Investor Networks"]
  },
  {
    icon:"🌐", index:"18",
    title:"International Trade, Exports & Global Market Access",
    subtitle:"Helping businesses expand globally and strengthen trade competitiveness.",
    tags:["Export Promotion","Import Management","Trade Facilitation","Global Market Entry","International Partnerships","Foreign Investments","Supply Chain Localization","Export-Oriented Manufacturing","Cross-Border Trade Strategy"]
  },
  {
    icon:"📡", index:"19",
    title:"Media, Communications & Digital Engagement",
    subtitle:"Enhancing visibility, influence and stakeholder engagement.",
    tags:["Digital Media","Strategic Communications","Public Relations","Social Media Strategy","Knowledge Platforms","Branding & Reputation Management","Content Development","Public Awareness Campaigns"]
  },
  {
    icon:"🏛", index:"20",
    title:"Tourism, Culture, Sports & Creative Economy",
    subtitle:"Promoting heritage, culture, creativity and experiential economies.",
    tags:["Tourism Development","Eco-Tourism","Tribal Tourism","Heritage Conservation","Museums","Sports Infrastructure","Cultural Industries","Digital Heritage Platforms","Creative Economy Initiatives"]
  },
  {
    icon:"🌿", index:"21",
    title:"CSR, ESG, Climate & Sustainability",
    subtitle:"Creating measurable environmental and social impact.",
    tags:["CSR Strategy & Implementation","ESG Advisory","Climate Action Programs","Carbon Management","Circular Economy","Sustainability Reporting","Green Growth Strategies","Social Impact Assessment"]
  },
  {
    icon:"🛡️", index:"22",
    title:"Defence, Homeland Security & Strategic Affairs",
    subtitle:"Strengthening national security and strategic capabilities.",
    tags:["Defence Manufacturing","Aerospace & Defence Technologies","Homeland Security","Border Infrastructure","Surveillance Systems","Strategic Technologies","Defence Innovation Ecosystems"]
  },
  {
    icon:"📊", index:"23",
    title:"Research, Surveys, Analytics & Knowledge Management",
    subtitle:"Delivering evidence-based insights for decision-making.",
    tags:["Baseline Studies","Endline Studies","Monitoring & Evaluation","Impact Assessments","Market Research","Socio-Economic Surveys","DPR Preparation","GIS Mapping","Data Intelligence","Policy Research","Economic Analysis","Knowledge Repositories"]
  },
  {
    icon:"🔄", index:"24",
    title:"Business Turnaround, Revival & Transformation",
    subtitle:"Reviving organizations and unlocking new growth opportunities.",
    tags:["Sick Industry Revival","Turnaround Strategy","Operational Restructuring","Business Transformation","Cost Optimization","Corporate Restructuring","Growth Acceleration Programs","Strategic Partnerships","Mergers & Acquisitions Support"]
  }
];

const EXPERTISE = [
  "Strategy & Management Consulting",
  "Public Policy & Governance",
  "Artificial Intelligence & Automation",
  "Digital Transformation",
  "Investment Promotion & Facilitation",
  "Program Management Units (PMUs)",
  "Project Management Consulting (PMC)",
  "Capacity Building & Institutional Strengthening",
  "Monitoring, Evaluation & Learning (MEL)",
  "Research & Analytics",
  "Public-Private Partnerships (PPP)",
  "Sustainability & ESG",
  "Technology Transfer",
  "Change Management",
  "Business Transformation",
  "Outcome & Impact Assessment",
  "Fund Raising & Investor Engagement",
  "Innovation & Ecosystem Development"
];

/* ── Render industry cards ─────────────────── */
const grid = document.getElementById('industries-grid');
const arrowSVG = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;

INDUSTRIES.forEach((ind, i) => {
  const card = document.createElement('article');
  card.className = 'industry-card';
  card.id = `card-${i + 1}`;
  card.setAttribute('data-title', ind.title.toLowerCase());
  card.setAttribute('data-tags', ind.tags.join(' ').toLowerCase());
  card.setAttribute('aria-label', ind.title);

  card.innerHTML = `
    <p class="card-index">${ind.index}</p>
    <div class="card-icon-box" aria-hidden="true">${ind.icon}</div>
    <h3 class="card-title">${ind.title}</h3>
    <p class="card-subtitle">${ind.subtitle}</p>
    <div class="card-tags" aria-label="Areas covered">
      ${ind.tags.map(t => `<span class="micro-tag">${t}</span>`).join('')}
    </div>
    <div class="card-foot">
      <span class="count-label">${ind.tags.length} areas covered</span>
      <div class="arrow-circle" aria-hidden="true">${arrowSVG}</div>
    </div>
  `;

  grid.appendChild(card);
});

/* ── Render expertise list ─────────────────── */
const csGrid = document.getElementById('cs-grid');
EXPERTISE.forEach((item, i) => {
  const el = document.createElement('div');
  el.className = 'cs-item';
  el.id = `exp-${i + 1}`;
  el.innerHTML = `
    <div class="cs-dot" aria-hidden="true"></div>
    <span class="cs-text">${item}</span>
  `;
  csGrid.appendChild(el);
});

/* ── Intersection observer ─────────────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const siblings = Array.from(entry.target.parentNode.children);
    const col = siblings.indexOf(entry.target) % 3;
    setTimeout(() => entry.target.classList.add('in-view'), col * 65);
    io.unobserve(entry.target);
  });
}, { threshold: 0.07, rootMargin: '0px 0px -36px 0px' });

document.querySelectorAll('.industry-card, .cs-item')
  .forEach(el => io.observe(el));

/* ── Search / filter ───────────────────────── */
const searchEl = document.getElementById('sector-search');
const countEl  = document.getElementById('visible-count');
const allCards = document.querySelectorAll('.industry-card');

searchEl.addEventListener('input', () => {
  const q = searchEl.value.toLowerCase().trim();
  let n = 0;
  allCards.forEach(card => {
    const match = !q
      || card.getAttribute('data-title').includes(q)
      || card.getAttribute('data-tags').includes(q);
    card.classList.toggle('hidden-card', !match);
    if (match) { n++; card.classList.add('in-view'); }
  });
  countEl.textContent = n;
});

/* ── Nav scroll effect ─────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });
