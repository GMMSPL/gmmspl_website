// careersData.js
// ALL job / position / HR data lives here. The page file does not need editing to add a job.

import {
  Cog,
  PencilRuler,
  Ruler,
  Briefcase,
  TrendingUp,
  Factory,
  ShieldCheck,
  Cpu,
  ClipboardList,
  Calculator,
  Users,
  GraduationCap,
  Gauge,
  Box,
  Hammer,
  Bot,
  Wrench,
} from "lucide-react";

/* ========================================================================== */
/*  HR CONTACTS                                                               */
/*  - DEFAULT_HR is used for every job that has no "hr" key.                  */
/*  - To give a job its own HR, add  hr: "reva"  (key from HR_CONTACTS).      */
/*  - Add  noCall: true  on a job to hide the Call link ("Please do not call") */
/* ========================================================================== */
export const DEFAULT_HR = {
  name: "Yojana Sambre",
  phone: "7058054831",
  whatsapp: 7058054831, // e.g. "7058054831" to show a WhatsApp button
  email: "hr@gmmspl.com",
};

export const HR_CONTACTS = {
  yojana: DEFAULT_HR,
  reva: {
    name: "Reva Girwalkar",
    phone: "9175760545",
    whatsapp: "9175760545",
    email: "hiring@gmmspl.com",
  },
  vaibhavi: {
    name: "Vaibhavi Rathor",
    phone: "7028422449",
    whatsapp: "7028422449",
    email: "hr.talent@gmmspl.com",
  },
  mrunal: {
    name: "Mrunal Dethe",
    phone: "9960006801",
    whatsapp: "9960006801",
    email: "recruiter@gmmspl.com",
  },
};

const digits = (s) => String(s || "").replace(/\D/g, "");

/** Returns the HR contact for a job (falls back to DEFAULT_HR) with ready-made links. */
export function getHr(job) {
  const c = (job && job.hr && HR_CONTACTS[job.hr]) || DEFAULT_HR;
  return {
    ...c,
    phoneHref: `tel:+91${digits(c.phone)}`,
    whatsappHref: c.whatsapp ? `https://wa.me/91${digits(c.whatsapp)}` : null,
  };
}

/** Helper used by the page for default-HR links (hero / FAQ / bottom CTA). */
export const DEFAULT_HR_LINKS = getHr(null);

/* ========================================================================== */
/*  DEPARTMENTS  →  accent colour (orange | cyan | emerald)                   */
/* ========================================================================== */
export const DEPARTMENTS = {
  "Application Engineering": "orange",
  "Design & Development": "emerald",
  "Digital Manufacturing Solutions": "cyan",
  "Production & Quality": "orange",
  "Maintenance & Automation": "cyan",
  "Projects, Accounts & HR": "emerald",
};

/* ========================================================================== */
/*  JOBS                                                                      */
/*                                                                            */
/*  Fields (all optional except id, title, dept, icon, exp, qual, summary,    */
/*  responsibilities, skills, tags):                                          */
/*  location, type, mode, positions, salary, reportsTo, industry, fresher,    */
/*  preferred, kpis, environment, note, hr, noCall, active                    */
/* ========================================================================== */
const ALL_JOBS = [
  /* ------------------------- EXISTING ROLES ------------------------- */
  {
    id: "application-engineer-cam",
    title: "Application Engineer – CAM",
    dept: "Application Engineering",
    icon: Cog,
    exp: "Relevant experience preferred",
    qual: "Diploma / BE / B.Tech in Mechanical Engineering or related field",
    location: "Pune, Maharashtra",
    summary:
      "We are looking for an experienced and motivated Application Engineer – CAM with strong knowledge of CNC programming, CAM applications and manufacturing processes. You will handle CNC program development, post-processor support, NC program verification and process improvement.",
    responsibilities: [
      {
        items: [
          "Develop CNC programs using fundamental CNC programming knowledge, including geometry creation, toolpath generation and toolpath post-processing.",
          "Work on CNC programming for turning (VTL & HTL), wirecut, 2-, 3- and 5-axis milling, mill-turn machines and CNC / VMC / HMC machines.",
          "Develop and customise 3-axis and 5-axis post processors according to machine and controller requirements.",
          "Verify NC programs against engineering drawings, specifications, manufacturing requirements and quality standards.",
          "Provide CNC process information such as programming hours, part cycle time, toolpath information and process data.",
          "Support process improvement activities to reduce manufacturing cost, improve productivity and enhance part quality.",
          "Assist in the creation, testing, debugging and modification of post processors for different machine and controller configurations.",
          "Support and train new users on CNC fundamentals and manufacturing processes.",
          "Work closely with manufacturing and engineering teams to resolve programming and process-related issues.",
          "Contribute actively to a team-oriented and collaborative work environment.",
        ],
      },
    ],
    skills: [
      "Strong knowledge of CNC programming and CAM",
      "3-axis and 5-axis machining",
      "Toolpath generation and post-processing",
      "CNC machine operations and controllers",
      "VMC / HMC / turning / mill-turn machines",
      "Engineering drawings and manufacturing processes",
      "Post processor development and debugging",
      "Problem-solving, analytical, communication and teamwork skills",
    ],
    tags: ["CNC", "CAM", "Post Processors", "5-Axis"],
  },
  {
    id: "design-engineer-draughtsman",
    title: "Design Engineer / Draughtsman",
    dept: "Design & Development",
    icon: PencilRuler,
    exp: "0–2 years (freshers can apply)",
    qual: "ITI / Diploma in Mechanical / Plastic / Tool Engineering",
    salary: "₹3–4 LPA",
    reportsTo: "Senior Engineer – Design & Development",
    fresher: true,
    summary:
      "Support the Design & Development team in designing and developing new products, molds and tools. You will handle drafting, 3D modelling, BOMs, drawing updates and assist in prototype measurement and validation under the guidance of senior engineers.",
    responsibilities: [
      {
        title: "Product & tool design",
        items: [
          "Provide drafting support and update engineering drawings.",
          "Prepare and maintain the Bill of Materials (BOM).",
          "Assist in 2D drafting and 3D modelling activities.",
          "Ensure proper documentation and drawing accuracy.",
        ],
      },
      {
        title: "New product development & validation",
        items: [
          "Assist in prototype measurement, inspection and validation.",
          "Support New Product Development (NPD) activities under senior engineers.",
          "Assist during product trials and validation processes.",
        ],
      },
      {
        title: "General",
        items: [
          "Support day-to-day activities of the Design & Development department.",
          "Maintain accurate records and documentation.",
          "Follow workplace safety, 5S and quality standards.",
          "Coordinate with production and other departments as required.",
        ],
      },
    ],
    skills: [
      "Basic to working knowledge of CAD and 3D modelling",
      "Engineering drawings and GD&T",
      "BOM preparation and documentation",
      "Basic understanding of mold / tool design",
      "Familiarity with prototyping and validation",
      "DFM/DFA and Moldflow/CAE awareness (added advantage)",
      "Engineering change management (preferred)",
    ],
    kpis: [
      "Accuracy in BOM preparation",
      "Timely completion of drawings and documentation",
      "Adherence to assigned design and development activities",
    ],
    environment:
      "Primarily office / design-studio based, with occasional visits to the shop floor and customer or vendor locations for tool trials and product launches. Shift-based working may be required as per the plant schedule.",
    tags: ["CAD", "3D Modelling", "BOM", "GD&T"],
  },
  {
    id: "senior-design-engineer",
    title: "Senior Design Engineer",
    dept: "Design & Development",
    icon: Ruler,
    exp: "3–5 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical / Plastic / Tool Engineering",
    summary:
      "A senior position in our Design & Development department for an engineer with 3–5 years of experience in mechanical, plastic or tool design.",
    note: "The detailed responsibilities for this role are shared by our HR team during the screening call.",
    responsibilities: [],
    skills: [],
    tags: ["Design", "Tooling", "Plastic"],
  },
  {
    id: "business-manager-ptc-creo",
    title: "Business Manager – PTC Creo",
    dept: "Digital Manufacturing Solutions",
    icon: TrendingUp,
    exp: "3–5 years",
    qual: "Bachelor's degree in Mechanical Engineering, Business Administration or related field",
    type: "Full-time",
    mode: "Office + field visits",
    positions: 1,
    summary:
      "Drive business growth for our PTC Creo software solutions. You will develop new business opportunities, acquire customers, manage client relationships and own the complete PTC Creo business vertical. The role needs strong field sales experience, technical understanding of CAD/CAM/PLM solutions and the ability to manage sales independently and achieve targets.",
    responsibilities: [
      {
        items: [
          "Identify potential customers and generate new business through field visits, cold calling, networking and market research.",
          "Develop and execute business development strategies to expand the PTC Creo customer base.",
          "Conduct face-to-face client meetings to understand requirements and recommend suitable solutions.",
          "Promote and demonstrate PTC Creo software to prospective customers.",
          "Manage the complete sales cycle: lead generation, follow-ups, negotiation and deal closure.",
          "Prepare and deliver sales presentations, proposals and commercial quotations.",
          "Build and maintain long-term relationships with clients and key accounts.",
          "Own the PTC Creo business vertical, including sales planning, pipeline management and revenue targets.",
          "Identify new market opportunities across manufacturing, automotive, product design and engineering industries.",
          "Coordinate with application engineering and technical teams for demonstrations, implementation and customer support.",
          "Monitor market trends, competitor activity and customer feedback to find growth opportunities.",
          "Travel extensively for client meetings, presentations and business development.",
        ],
      },
    ],
    skills: [
      "3–5 years in field sales, business development or technical sales",
      "CAD/CAM/CAE/PLM or engineering software sales (preferred)",
      "Good understanding of PTC Creo and mechanical design / manufacturing workflows",
      "Strong communication, presentation, negotiation and client-handling skills",
      "Ability to manage a sales pipeline independently and close deals",
      "Target-oriented, self-motivated and willing to travel extensively",
    ],
    preferred:
      "Candidates who have sold engineering software, CAD solutions or technical products to manufacturing, automotive and engineering companies.",
    tags: ["PTC Creo", "Field Sales", "CAD", "B2B"],
  },
  {
    id: "business-manager-cimatron",
    title: "Business Manager – Cimatron",
    dept: "Digital Manufacturing Solutions",
    icon: Briefcase,
    exp: "3–5 years",
    qual: "Diploma or Bachelor's degree in Mechanical, Production, Tool & Die or related field",
    type: "Full-time",
    mode: "Office + field visits",
    positions: 1,
    summary:
      "Drive sales and business development for our Cimatron CAD/CAM software solutions. You will identify new opportunities, acquire customers, manage client relationships and own the Cimatron business vertical. Experience in field or technical sales, ideally in CAD/CAM or manufacturing, with an understanding of mould and die design and CNC machining, is expected.",
    responsibilities: [
      {
        items: [
          "Identify potential customers and generate new business through field visits, cold calling, networking and market research.",
          "Develop and execute business development strategies to expand the Cimatron customer base.",
          "Conduct client meetings to understand requirements in mould design, die design, tool rooms and CNC machining.",
          "Promote and demonstrate Cimatron CAD/CAM software to prospective customers.",
          "Manage the complete sales cycle: lead generation, follow-ups, negotiation and deal closure.",
          "Prepare and deliver sales presentations, proposals and commercial quotations.",
          "Build long-term relationships with manufacturing clients and key accounts.",
          "Own the Cimatron business vertical, including sales planning, pipeline management and revenue targets.",
          "Find new opportunities in tool rooms, mould and die manufacturing and precision engineering.",
          "Coordinate with application engineering and technical teams for demonstrations, implementation and support.",
          "Monitor market trends, competitor activity and customer feedback.",
          "Travel extensively for client visits, presentations and business development.",
        ],
      },
    ],
    skills: [
      "3–5 years in field sales, business development or technical sales",
      "CAD/CAM software or manufacturing solutions sales (preferred)",
      "Understanding of Cimatron, CAD/CAM workflows, mould and die design or CNC machining",
      "Strong communication, presentation, negotiation and client-handling skills",
      "Ability to manage a sales pipeline independently and close deals",
      "Target-oriented, self-motivated and willing to travel extensively",
    ],
    preferred:
      "Candidates with experience in CAD/CAM software sales, tool rooms, mould and die manufacturing, CNC machining or precision engineering.",
    tags: ["Cimatron", "CAD/CAM", "Mould & Die", "Field Sales"],
  },

  /* ----------------------------- NEW ROLES ----------------------------- */
  {
    id: "design-engineer-valves",
    title: "Design Engineer – Valves",
    dept: "Design & Development",
    icon: Gauge,
    hr: "mrunal",
    exp: "2–3 years",
    qual: "Bachelor's Degree in Mechanical Engineering or a related discipline",
    location: "Bhosari, Pune, Maharashtra",
    type: "Full-time",
    industry: "Industrial Valves / Engineering",
    summary:
      "We are looking for a skilled Design Engineer with 2–3 years of relevant experience in designing safety valves, control valves and related piping components. You will develop designs, prepare engineering drawings, ensure compliance with industry standards and coordinate with cross-functional teams.",
    responsibilities: [
      {
        items: [
          "Design and develop safety valves, control valves and related piping components.",
          "Prepare engineering drawings, Bills of Materials (BOMs) and technical documentation.",
          "Review customer specifications and ensure compliance with applicable engineering standards.",
          "Coordinate with design, manufacturing and testing teams.",
          "Perform engineering calculations and support design validation.",
          "Troubleshoot design-related issues and contribute to continuous improvement.",
          "Ensure design accuracy and quality as per project requirements.",
        ],
      },
    ],
    skills: [
      "Experience in industrial valve design, including safety valves and control valves",
      "Knowledge of ASME, API, ANSI and other relevant engineering standards",
      "Proficiency in CAD software and engineering design calculations",
      "Good technical, analytical and problem-solving skills",
      "Strong communication and teamwork abilities",
    ],
    tags: ["Valves", "ASME / API", "CAD", "BOM"],
  },
  {
    id: "training-consultant-cad",
    title: "Training Consultant (CAD Courses)",
    dept: "Digital Manufacturing Solutions",
    icon: GraduationCap,
    exp: "2–5 years",
    qual: "Bachelor's degree in any discipline (Engineering or Management is an added advantage)",
    location: "Viman Nagar, Pune",
    type: "Full-time",
    summary:
      "GMMSPL is looking for a dynamic and result-oriented Training Consultant to manage, promote and generate business for our CAD/CAM/CAE training programs. You will counsel students, fresh graduates and working professionals, convert enquiries into admissions and build relationships with colleges and corporate clients.",
    responsibilities: [
      {
        items: [
          "Counsel students, engineering graduates and working professionals about CAD/CAM/CAE software training programs and career opportunities.",
          "Promote technical CAD software courses and other engineering design software.",
          "Handle walk-in, telephone, WhatsApp and online enquiries and convert them into course enrolments.",
          "Generate new leads through college visits, references, online platforms, seminars and marketing activities.",
          "Develop and maintain relationships with engineering colleges, Training & Placement Officers (TPOs), institutions and corporate clients.",
          "Identify training requirements from colleges and industries and propose suitable training programs.",
          "Coordinate training batches, schedules, faculty availability and student requirements.",
          "Follow up with prospective students and ensure timely conversion of enquiries into admissions.",
          "Promote programs through digital marketing, college activities, seminars, workshops and campaigns.",
          "Maintain enquiry records, lead details, admission reports and student feedback.",
          "Coordinate with internal teams and trainers for smooth training delivery and student satisfaction.",
        ],
      },
    ],
    skills: [
      "2–5 years in educational counselling, student admissions, training consultancy, sales or business development",
      "Experience in lead generation, customer handling, follow-ups and business conversion",
      "Excellent verbal and written communication skills",
      "Strong counselling, presentation, negotiation and convincing skills",
      "Good relationship-building and coordination skills",
      "Basic knowledge of MS Office (Excel, Word, PowerPoint)",
      "Ability to work independently and achieve assigned targets",
      "Knowledge of CAD/CAM/CAE software or the engineering training industry (added advantage)",
    ],
    preferred:
      "Target-oriented, confident and self-motivated candidates who are comfortable with engineering students, fresh graduates, working professionals, colleges and corporate clients, and willing to travel for college visits and seminars.",
    tags: ["Counselling", "Admissions", "CAD Training", "Sales"],
  },
  {
    id: "plant-maintenance-manager",
     hr: "reva",
    title: "Plant Maintenance Manager",
    dept: "Maintenance & Automation",
    icon: Wrench,
    exp: "12–16 years",
    qual: "B.E. / B.Tech in Mechanical or Electrical Engineering",
    location: "Nighoje, Chakan, Pune",
    type: "Full-time",
    note: "Age limit: up to 40 years. Please do not call. Shortlisted candidates will be contacted by the HR team.",
    noCall: true,
    summary:
      "We are looking for an experienced Plant Maintenance Manager to lead overall plant maintenance activities, ensure maximum machine availability, minimise breakdowns and maintain efficient operations across manufacturing processes.",
    responsibilities: [
      {
        items: [
          "Manage complete plant maintenance activities, including preventive, predictive and breakdown maintenance.",
          "Handle maintenance of plastic injection moulding machines, insert moulding machines, sheet metal stamping presses and tool-room equipment.",
          "Ensure maximum machine uptime through effective maintenance planning and execution.",
          "Monitor and improve maintenance KPIs such as MTTR, MTBF and equipment availability.",
          "Lead electrical and mechanical maintenance, including PLCs, motors, drives, control panels, hydraulics and pneumatics.",
          "Manage utilities such as air compressors, chillers, cooling towers and DG sets.",
          "Conduct root cause analysis and implement corrective and preventive actions to avoid recurring breakdowns.",
          "Plan and implement TPM, 5S and continuous improvement activities.",
          "Manage maintenance budgets, spare parts inventory, vendor coordination and cost control.",
          "Lead, train and supervise maintenance engineers, technicians and supporting staff.",
          "Ensure compliance with safety standards, maintenance documentation and statutory requirements.",
        ],
      },
    ],
    skills: [
      "12–16 years in plant maintenance within a manufacturing environment",
      "Strong hands-on knowledge of plastic injection moulding and sheet metal stamping maintenance",
      "Experience in both electrical and mechanical maintenance",
      "Knowledge of preventive maintenance, breakdown analysis, TPM, RCA, MTTR and MTBF",
      "Experience handling maintenance teams, budgets, utilities and spare parts management",
      "Strong troubleshooting, leadership and problem-solving skills",
    ],
    tags: ["Maintenance", "TPM", "Injection Moulding", "Stamping"],
  },
  {
    id: "accounts-executive",
    title: "Accounts Executive",
    dept: "Projects, Accounts & HR",
    icon: Calculator,
    exp: "1–1.5 years",
    qual: "B.Com / M.Com",
    location: "Bhosari, Pune",
    hr: "reva",
    noCall: true,
    summary:
      "We are looking for an Accounts Executive with practical experience in day-to-day accounting operations, with hands-on knowledge of Tally ERP / Tally Prime, GST, TDS and basic accounting procedures.",
    note: "Hands-on working experience in Tally ERP / Tally Prime is mandatory. Candidates with only theoretical knowledge of accounting or Tally will not be considered.",
    responsibilities: [
      {
        items: [
          "Handle daily accounting entries and transactions.",
          "Manage purchase, sales, payment and receipt entries.",
          "Maintain vendor and customer ledgers.",
          "Handle GST and TDS entries and invoice verification.",
          "Perform bank reconciliation and vendor ledger reconciliation.",
          "Maintain purchase bills, expense records and supporting documents.",
          "Assist with accounts payable, accounts receivable and monthly closing activities.",
        ],
      },
    ],
    skills: [
      "B.Com / M.Com graduate",
      "1–1.5 years of relevant accounting experience",
      "Mandatory hands-on experience in Tally ERP / Tally Prime",
      "Basic knowledge of GST, TDS and accounting principles",
      "Understanding of purchase and sales accounting",
      "Knowledge of bank reconciliation and ledger maintenance",
      "Basic MS Excel skills",
    ],
    preferred:
      "Manufacturing or automotive industry experience. Knowledge of inventory-related accounting is an added advantage.",
    tags: ["Tally Prime", "GST", "TDS", "Accounts"],
  },
  {
    id: "testing-validation-maintenance-engineer",
    title: "Testing, Validation & Maintenance Engineer",
    dept: "Maintenance & Automation",
    icon: Wrench,
    exp: "1–2 years",
    qual: "Diploma / B.E. / B.Tech – Electrical or Mechanical",
    location: "Bhosari MIDC, Pune",
    type: "Full-time",
    positions: 2,
    hr: "reva",
    noCall: true,
    summary:
      "Looking for a Testing, Validation & Maintenance Engineer with mandatory hands-on experience in industrial machine maintenance and knowledge of electrical and mechanical troubleshooting. Automotive industry experience is preferred.",
    responsibilities: [
      {
        items: [
          "Conduct testing and validation of automotive switches, lamps and electromechanical components.",
          "Perform vibration and environmental chamber testing.",
          "Handle preventive and breakdown maintenance of machines, equipment and testing fixtures.",
          "Troubleshoot electrical circuits, wiring, mechanical, pneumatic and hydraulic systems.",
          "Maintain and modify mechanical fixtures and testing setups.",
          "Assist in PLC-based machine troubleshooting and basic programming.",
          "Maintain testing reports and preventive maintenance records.",
        ],
      },
    ],
    skills: [
      "Mandatory hands-on experience in industrial machine maintenance",
      "Knowledge of electrical wiring, circuits and mechanical troubleshooting",
      "Practical exposure to testing and validation activities",
      "Basic knowledge of PLC, pneumatic and hydraulic systems",
      "Knowledge of lathe, milling and grinding machines",
    ],
    preferred:
      "Candidates from the automotive or automotive component manufacturing industry, and those with hands-on experience in both machine maintenance and product testing.",
    tags: ["Maintenance", "Testing", "PLC Basics", "Automotive"],
  },
  {
    id: "plc-programmer-automation-engineer",
    title: "PLC Programmer / Automation Engineer",
    dept: "Maintenance & Automation",
    icon: Cpu,
    exp: "3+ years",
    hr: "mrunal", 
    qual: "BE / Diploma in Electrical, Electronics, E&TC or Instrumentation Engineering",
    type: "Full-time",
    industry: "Project-Based Industrial Automation",
    summary:
      "We engineer and manufacture industrial automation systems, control panels, material handling equipment, testing machines and special-purpose machines (SPMs) for Automotive, Oil & Gas, Pharmaceuticals, Food & Beverages, Power and other sectors, with a focus on Industry 4.0. You will handle application study, PLC/HMI programming, system integration, troubleshooting, project execution and commissioning support.",
    responsibilities: [
      {
        items: [
          "Develop and execute complete programs for PLC, HMI, SCADA, servo drives, VFDs and other automation systems.",
          "Study project applications and understand technical requirements before starting programming.",
          "Handle assigned programming tasks while coordinating with the Project Manager.",
          "Perform electrical troubleshooting of industrial controllers, control panels, wiring and related systems.",
          "Identify and resolve real-time programming errors, particularly in ladder logic.",
          "Work independently and coordinate with the project team for smooth execution.",
          "Provide on-site support for program execution, electrical installation, customer guidance and online commissioning.",
          "Handle project execution, integration and process verification using Pro-face, Delta, Omron, Mitsubishi and Siemens platforms.",
          "Ensure timely completion of assigned projects and maintain quality standards.",
          "Respond promptly to customer requirements and support customer satisfaction.",
        ],
      },
    ],
    skills: [
      "Minimum 3 years in industrial automation / project-based automation companies",
      "Strong hands-on knowledge of PLC, HMI, SCADA, servo drives and VFD programming",
      "Practical experience with Siemens, Mitsubishi, Omron, Delta and Pro-face",
      "Understanding of system integration, machine vision, control panels, commissioning and testing",
      "Good knowledge of ladder logic programming and electrical troubleshooting",
      "Strong planning, prioritisation, coordination and problem-solving skills",
      "Must have own two-wheeler or vehicle for customer site travel (travel expenses reimbursed as per company policy)",
    ],
    preferred:
      "An experienced Automation Engineer with hands-on exposure to project execution, PLC programming, system integration and on-site commissioning.",
    tags: ["PLC", "HMI / SCADA", "Siemens", "Commissioning"],
  },
  {
    id: "project-engineer",
    title: "Project Engineer",
    dept: "Projects, Accounts & HR",
    icon: ClipboardList,
    exp: "Fresher",
    hr: "mrunal",
    qual: "B.E. / B.Tech in Mechanical, Civil or Electrical Engineering",
    location: "Vile Parle, Mumbai",
    reportsTo: "Project Manager",
    fresher: true,
    summary:
      "We are looking for a Project Engineer to support project coordination and execution, working closely with the Project Manager, clients, vendors and site teams to ensure smooth project delivery, accurate documentation and timely resolution of technical and execution-related requirements.",
    responsibilities: [
      {
        items: [
          "Support the Project Manager in day-to-day project planning, execution, tracking, coordination and follow-ups.",
          "Develop and track project plans, schedules, milestones, deliverables and critical activities.",
          "Prepare and maintain project documentation: schedules, MOMs, site reports, technical submissions, checklists, progress updates and handover records.",
          "Coordinate with clients, consultants, vendors, site teams and internal departments for approvals, clarifications and action closure.",
          "Monitor site execution, identify constraints, delays, risks and resource needs, and coordinate corrective actions.",
          "Support technical evaluation of drawings, specifications, BOQs, vendor proposals and materials.",
          "Coordinate technical queries, deviations, changes and execution issues with engineering, client, vendor and site teams.",
          "Participate in project review meetings and report progress, risks, decisions and next steps.",
          "Coordinate material requirements and dispatch priorities with purchase, production, engineering and logistics teams.",
          "Support project cost, material and resource planning to minimise execution delays.",
          "Ensure execution complies with approved drawings, specifications, quality standards, safety practices and client requirements.",
          "Take ownership of assigned workstreams and ensure timely closure of technical, commercial and execution actions.",
          "Support project handover, documentation, records and close-out activities.",
        ],
      },
    ],
    skills: [
      "B.E. / B.Tech in Mechanical, Civil or Electrical Engineering",
      "Fresher interested in project engineering, EPC execution, industrial projects, fire safety projects or infrastructure",
      "Strong written and verbal communication, including clear updates and reports",
      "Ability to coordinate with multiple stakeholders with attention to detail and follow-through",
      "Practical problem-solving ability, ownership mindset and willingness to support site teams",
      "Basic understanding of quality, safety and compliance expectations in project execution",
    ],
    tags: ["Project Coordination", "Site Execution", "Documentation", "Fresher"],
  },
  {
    id: "ptc-creo-design-engineer-hvac",
    hr: "mrunal",
    title: "PTC Creo Design Engineer – Product Design",
    dept: "Design & Development",
    icon: PencilRuler,
    exp: "0–3 years (freshers can apply)",
    qual: "Diploma / BE / B.Tech – Mechanical Engineering",
    location: "Talwade, Pune",
    salary: "₹4.0 – ₹4.5 LPA",
    type: "Full-time",
    fresher: true,
    summary:
      "We are looking for a PTC Creo Design Engineer with knowledge of mechanical design and product development, particularly in HVAC systems. You will develop 3D models, 2D engineering drawings, assemblies and manufacturing designs using PTC Creo.",
    responsibilities: [
      {
        items: [
          "Create 3D models, 2D drawings and mechanical assemblies using PTC Creo.",
          "Develop and modify mechanical components for HVAC systems.",
          "Prepare detailed manufacturing drawings and Bill of Materials (BOM).",
          "Apply GD&T principles and maintain design accuracy.",
          "Handle design revisions, technical documentation and drawing updates.",
          "Understand material selection and manufacturing processes.",
          "Coordinate with manufacturing, quality and sourcing teams.",
          "Support prototype development, testing and product validation.",
          "Ensure designs meet engineering specifications and quality standards.",
        ],
      },
    ],
    skills: [
      "Working knowledge of PTC Creo Parametric",
      "3D modelling, 2D drafting and assembly design",
      "Understanding of GD&T and engineering drawings",
      "Basic knowledge of HVAC systems and mechanical design",
      "Manufacturing processes such as machining, welding and sheet metal",
      "Knowledge of product development and design documentation",
      "Good technical understanding and willingness to learn",
    ],
    tags: ["PTC Creo", "HVAC", "GD&T", "Sheet Metal"],
  },
  {
    id: "production-engineer-automotive",
    title: "Production Engineer",
    dept: "Production & Quality",
    icon: Factory,
    exp: "1–2 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical or Production",
    location: "Bhosari MIDC, Pune",
    industry: "Automotive Manufacturing",
    hr: "reva",
    noCall: true,
    note: "Only candidates with relevant automotive manufacturing experience should apply.",
    summary:
      "We are looking for a Production Engineer to handle daily production activities, shop-floor operations and production reporting in an automotive manufacturing environment.",
    responsibilities: [
      {
        items: [
          "Handle daily production activities and monitor production targets.",
          "Manage shop-floor operations and coordinate with production staff.",
          "Maintain production reports and necessary documentation.",
          "Read and understand engineering drawings.",
          "Monitor production quality, rejection and material wastage.",
          "Coordinate with Quality, Stores and other departments.",
        ],
      },
    ],
    skills: [
      "1–2 years of relevant automotive industry experience",
      "Knowledge of plastic production processes (preferred)",
      "Automotive switches manufacturing experience (preferred)",
      "Tally and SAP knowledge is mandatory",
      "Knowledge of production documentation and engineering drawing reading",
    ],
    tags: ["Production", "Automotive", "SAP", "Tally"],
  },
  {
    id: "quality-engineer-pdi",
    title: "Quality Engineer (PDI – Pre-Dispatch Inspection)",
    dept: "Production & Quality",
    icon: ShieldCheck,
    exp: "0–2 years (freshers can apply)",
    qual: "Diploma / B.E. in Electrical, Electronics or Mechanical Engineering",
    location: "Bhosari MIDC, Pune",
    type: "Full-time",
    fresher: true,
    hr: "reva",
    noCall: true,
    note: "Apply by email with subject: Application – Quality Engineer (PDI). You can also apply directly through Indeed.",
    summary:
      "We are looking for a detail-oriented Quality Engineer – PDI to handle pre-dispatch inspection and product testing. The candidate should have a basic understanding of electrical/circuit drawings, technical specifications, drawing parameters and quality inspection procedures.",
    responsibilities: [
      {
        items: [
          "Perform Pre-Dispatch Inspection (PDI) of automotive electrical and electromechanical products.",
          "Read and interpret electrical drawings, circuit diagrams and technical drawings.",
          "Understand drawing specifications, dimensions, technical parameters and quality requirements.",
          "Conduct product inspection and functional testing as per defined standards.",
          "Verify product quality and ensure compliance with drawing specifications.",
          "Identify defects, deviations and quality issues during inspection.",
          "Prepare and maintain inspection reports, testing records and quality documents.",
          "Coordinate with production and quality teams to resolve inspection-related issues.",
          "Ensure products meet quality standards before dispatch.",
        ],
      },
    ],
    skills: [
      "Basic knowledge of PDI and quality inspection activities",
      "Ability to read and understand electrical/circuit diagrams",
      "Knowledge of technical drawings, specifications and parameters",
      "Understanding of product testing and functional testing procedures",
      "Basic knowledge of measuring instruments and quality tools",
      "Good observation, analytical and problem-solving skills",
    ],
    preferred:
      "Candidates from automotive, electrical or electronic manufacturing industries.",
    tags: ["PDI", "Quality", "Circuit Drawings", "Inspection"],
  },
  {
    id: "mold-design-engineer-senior",
    title: "Mold Design Engineer – Plastic Injection Mould (Experienced)",
    dept: "Design & Development",
    icon: Box,
    exp: "1–10 years",
    qual: "Diploma / B.E. in Mechanical Engineering or equivalent",
    type: "Full-time",
    salary: "As per experience and interview",
    industry: "Plastic Injection Moulding / Tooling",
    hr: "vaibhavi",
    summary:
      "We are looking for an experienced Mold Design Engineer with strong expertise in plastic injection mould design and hands-on proficiency in UG NX 12 – Mold Wizard (mandatory). You should be able to independently handle complete mould design projects, ensuring design accuracy, manufacturability, cost-effectiveness and timely delivery.",
    responsibilities: [
      {
        items: [
          "Design 2-plate, 3-plate, hot runner and cold runner injection moulds.",
          "Develop complete mould designs using UG NX 12 – Mold Wizard.",
          "Perform core and cavity extraction, parting line development and parting surface creation.",
          "Design sliders, lifters, inserts and splits, and select standard or customised mould bases.",
          "Prepare detailed 2D manufacturing drawings, assembly drawings and Bill of Materials (BOM).",
          "Design cooling systems, ejector mechanisms and gating layouts.",
          "Perform shrinkage and safe steel calculations based on customer requirements.",
          "Coordinate with tool room, manufacturing and process teams for smooth project execution.",
          "Modify and optimise mould designs based on mould trial results and inspection feedback.",
          "Support mould trials, troubleshooting and design improvement activities.",
        ],
      },
    ],
    skills: [
      "1–10 years of relevant experience in plastic injection mould design",
      "Strong hands-on proficiency in UG NX 12 – Mold Wizard (mandatory)",
      "Excellent understanding of mould design fundamentals and construction",
      "Good knowledge of plastic materials, shrinkage and injection moulding processes",
      "Knowledge of tool steels, heat treatment, hot runner and cold runner systems",
      "Ability to interpret component drawings, GD&T and engineering tolerances",
      "Strong understanding of mould manufacturing processes",
      "Ability to independently handle complete mould design projects",
    ],
    preferred:
      "Experience in automotive, white goods, consumer goods or industrial components; DFM / DFA knowledge; basic Moldflow; multi-cavity and family moulds; mould trial analysis; DCN / ECN processes.",
    tags: ["UG NX 12", "Mold Wizard", "Injection Mould", "Hot Runner"],
  },
  {
    id: "design-engineer-npd",
    title: "Design Engineer (NPD Department) – Freshers",
    dept: "Design & Development",
    icon: PencilRuler,
    exp: "Freshers only",
    qual: "Diploma / B.E. / B.Tech in Mechanical or Production Engineering",
    location: "Bhosari, Pune",
    type: "Full-time, Permanent",
    fresher: true,
    hr: "reva",
    note: "Freshers only. Candidates with prior full-time work experience are not eligible.",
    summary:
      "We are looking for enthusiastic freshers to join the Design – New Product Development (NPD) department. You need basic knowledge of Creo and a strong interest in product design and mechanical design. You will support the design team in 3D modelling, 2D engineering drawings and new product development.",
    responsibilities: [
      {
        items: [
          "Create and modify 3D models using Creo software.",
          "Prepare and update 2D engineering drawings as per design requirements.",
          "Support design and development of new automotive components.",
          "Review product designs, dimensions and technical specifications.",
          "Understand engineering drawings, basic GD&T and manufacturing requirements.",
          "Coordinate with Design, Production and Quality teams during product development.",
          "Support prototype development, design trials and product improvement activities.",
          "Maintain design documents and technical records.",
          "Participate in NPD activities from concept to product development.",
        ],
      },
    ],
    skills: [
      "Basic knowledge of Creo software (mandatory)",
      "Good understanding of engineering drawing fundamentals",
      "Basic knowledge of 3D modelling and 2D drafting",
      "Interest in product design, mechanical design and NPD activities",
      "Basic understanding of manufacturing processes (preferred)",
      "Good learning ability, attention to detail and problem-solving skills",
    ],
    tags: ["Creo", "NPD", "3D Modelling", "Fresher"],
  },
  {
    id: "mold-design-engineer-fresher",
    title: "Mold Design Engineer – Plastic Injection Mould (Freshers / 0–3 yrs)",
    dept: "Design & Development",
    icon: Box,
    exp: "Freshers / 0–3 years",
    qual: "Diploma / B.E. in Mechanical Engineering / 4-Year Advanced Tool & Die Making Diploma",
    location: "Pune, Maharashtra",
    type: "Full-time",
    fresher: true,
    hr: "vaibhavi",
    summary:
      "We are looking for enthusiastic and technically skilled Mold Design Engineers with a background in Mechanical Engineering or Tool & Die Making. Candidates should have basic knowledge of plastic injection mould design and 3D modelling.",
    responsibilities: [
      {
        items: [
          "Assist in designing plastic injection moulds as per component requirements.",
          "Develop 3D models of mould components using UG NX.",
          "Work on core, cavity, inserts and other mould components.",
          "Assist in designing 2-plate and 3-plate injection moulds.",
          "Understand mould construction, parting lines and mould opening mechanisms.",
          "Prepare 2D manufacturing drawings and detailed mould assemblies.",
          "Work on UG NX 12 – Mold Wizard for mould design applications.",
          "Understand cooling systems, ejection systems, sliders and lifters.",
          "Coordinate with senior designers for design development and modifications.",
          "Support design corrections based on manufacturing requirements.",
        ],
      },
    ],
    skills: [
      "Basic knowledge of plastic injection mould design",
      "Knowledge of UG NX / UG NX 12 – Mold Wizard (preferred)",
      "Understanding of 3D modelling, part design and assembly",
      "Basic knowledge of mould components and construction",
      "Ability to read and interpret 2D engineering drawings",
      "Knowledge of core, cavity, inserts and mould mechanisms",
      "Good technical understanding and willingness to learn",
    ],
    preferred:
      "Freshers with a 4-Year Advanced Tool & Die Making Diploma; candidates with UG NX training or practical Mold Wizard knowledge.",
    tags: ["UG NX", "Mold Wizard", "Tool & Die", "Fresher"],
  },
  {
    id: "plastic-product-design-engineer",
    title: "Plastic Product Design Engineer",
    dept: "Design & Development",
    icon: Box,
    exp: "Minimum 2 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical Engineering",
    location: "MIDC Bhosari, Pune",
    industry: "Automotive / Auto Components / Plastic Injection Moulding",
    hr: "reva",
    summary:
      "We are looking for an experienced Plastic Product Design Engineer with hands-on experience in designing plastic components for automotive applications, with good knowledge of 3D modelling, 2D drafting, plastic part design and injection moulding processes.",
    responsibilities: [
      {
        items: [
          "Design and develop plastic components for automotive applications.",
          "Prepare 3D models and 2D engineering drawings.",
          "Work on plastic housings, covers, enclosures, switches and other plastic components.",
          "Apply plastic part design concepts: wall thickness, ribs, bosses, draft angles and snap-fit joints.",
          "Work on injection moulding processes and plastic material selection.",
          "Coordinate with Production, Quality and Tool Room teams for design feasibility.",
          "Support New Product Development (NPD), design modifications and product improvements.",
          "Handle prototype development, testing and design validation.",
        ],
      },
    ],
    skills: [
      "Minimum 2 years of hands-on experience in plastic product design",
      "Working knowledge of CATIA / Creo / SolidWorks / NX",
      "Good understanding of 3D modelling and 2D drafting",
      "Knowledge of plastic materials such as ABS, PP and Nylon",
      "Understanding of injection moulding and plastic component design",
      "Knowledge of GD&T, engineering drawings and manufacturing processes",
      "Experience in automotive plastic components (preferred)",
    ],
    tags: ["Plastic Design", "Injection Moulding", "CATIA / Creo / NX", "Automotive"],
  },
  {
    id: "hr-admin-executive",
    title: "HR & Admin Executive",
    dept: "Projects, Accounts & HR",
    icon: Users,
    exp: "1–3 years",
    qual: "Graduate (experience in HR / Office / Facility Administration)",
    location: "Chakan, Nigoje",
    type: "Full-time",
    hr: "mrunal",
    summary:
      "We are looking for an active and responsible HR & Admin Executive to manage day-to-day administrative activities, front-office operations, employee attendance, visitor management, workplace discipline and facility maintenance, ensuring smooth office operations and proper workplace standards.",
    responsibilities: [
      {
        title: "Front office & reception",
        items: [
          "Handle reception activities and attend to incoming visitors.",
          "Manage visitor entries and coordinate with security for gate access and approvals.",
          "Ensure visitors are attended to professionally.",
        ],
      },
      {
        title: "Attendance & employee monitoring",
        items: [
          "Monitor daily employee attendance and punctuality.",
          "Coordinate with employees and departments on attendance-related matters.",
          "Observe employee discipline and ensure staff follow workplace rules.",
        ],
      },
      {
        title: "Workplace discipline & grooming",
        items: [
          "Ensure employees follow the prescribed dress code.",
          "Monitor proper attire, footwear and general grooming standards.",
          "Coordinate with employees and supervisors on discipline-related concerns.",
        ],
      },
      {
        title: "Housekeeping & hygiene",
        items: [
          "Regularly monitor workplace cleanliness and hygiene.",
          "Ensure office areas, common spaces and facilities are maintained properly.",
          "Coordinate with housekeeping staff to maintain cleanliness standards.",
        ],
      },
      {
        title: "General administration & hospitality",
        items: [
          "Handle day-to-day administrative activities.",
          "Manage visitor hospitality and staff-related arrangements.",
          "Coordinate with security, housekeeping and other support staff.",
          "Ensure smooth functioning of daily office operations.",
        ],
      },
    ],
    skills: [
      "Good communication and coordination skills",
      "Strong observation and monitoring abilities",
      "Ability to handle multiple administrative responsibilities",
      "Professional and disciplined approach",
      "Good interpersonal and problem-solving skills",
      "Basic computer knowledge and MS Office skills",
    ],
    preferred:
      "Candidates with experience in reception, attendance, visitor management, housekeeping and employee discipline. Proactive, responsible and comfortable with day-to-day administrative operations.",
    tags: ["HR Admin", "Front Office", "Attendance", "Facility"],
  },
  {
    id: "mold-design-engineer-automotive",
    title: "Mold Design Engineer – Automotive Plastic Components",
    dept: "Design & Development",
    icon: Box,
    exp: "4–7 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical Engineering / Production Engineering",
    location: "Pune, Maharashtra",
    type: "Full-time",
    industry: "Automotive / Engineering Design",
    hr: "vaibhavi",
    summary:
      "We are looking for an experienced Mold Design Engineer with 4–7 years of experience in automotive product and plastic component design, with strong knowledge of 3D modelling, 2D detailing and automotive plastic component development, along with an understanding of injection moulding and manufacturing requirements.",
    responsibilities: [
      {
        items: [
          "Design and develop automotive plastic components and interior parts using 3D CAD software.",
          "Create 3D models, 2D drawings, assemblies and manufacturing drawings.",
          "Work on automotive interior components such as dashboards, door trims, centre consoles and pillar trims.",
          "Understand product requirements, design specifications and manufacturing feasibility.",
          "Apply draft angles, parting lines, wall thickness, ribs, bosses and plastic design principles.",
          "Ensure designs are suitable for injection moulding and manufacturing.",
          "Coordinate with mould/tool design, manufacturing and engineering teams to resolve design issues.",
          "Implement customer requirements, engineering changes and design modifications.",
          "Prepare engineering documentation and Bill of Materials (BOM).",
          "Support design validation and engineering analysis wherever required.",
        ],
      },
    ],
    skills: [
      "4–7 years in automotive product / plastic component design",
      "Good knowledge of mechanical and product design",
      "Hands-on experience with CATIA, Siemens NX, Creo, SolidWorks or similar CAD",
      "Knowledge of automotive plastic component design",
      "Understanding of plastic part design and injection moulding processes",
      "Knowledge of GD&T and engineering drawings",
      "Understanding of DFM/DFA and manufacturing processes",
      "Good problem-solving and communication skills",
    ],
    preferred:
      "Experience with automotive interior components (dashboards, door trims, centre consoles, pillar trims), injection moulding and tooling, and automotive OEMs or Tier-1 suppliers.",
    tags: ["Automotive Interiors", "CATIA / NX", "Plastic Design", "DFM"],
  },
  {
    id: "production-supervisor",
    title: "Production Supervisor",
    dept: "Production & Quality",
    icon: Factory,
    exp: "3–5 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical, Production or Plastic Engineering",
    location: "Chakan, Nighoje, Pune",
    salary: "₹3–4 LPA",
    type: "Full-time",
    hr: "reva",
    noCall: true,
    note: "Apply by email with subject: Production Supervisor – [Your Name].",
    summary:
      "We are looking for an experienced Production Supervisor to manage daily shop-floor operations, achieve production targets and maintain quality and safety standards.",
    responsibilities: [
      {
        items: [
          "Monitor daily production activities and achieve production targets.",
          "Set and monitor machine process parameters as per production requirements.",
          "Supervise shop-floor operators and allocate manpower according to production plans.",
          "Ensure operators follow SOPs and work instructions.",
          "Monitor production quality and coordinate with Quality to resolve process-related issues.",
          "Prepare and maintain daily shift production reports and records.",
          "Identify production issues and process deviations and take corrective actions.",
          "Ensure proper utilisation of manpower, machines and materials.",
          "Maintain 5S, safety and quality standards on the shop floor.",
          "Guide operators and junior team members to improve productivity.",
        ],
      },
    ],
    skills: [
      "Strong knowledge of production processes and machine operations",
      "Understanding of process parameters and quality standards",
      "Ability to handle shop-floor manpower and production activities",
      "Knowledge of SOPs, 5S and workplace safety practices",
      "Basic understanding of Kaizen and Lean Manufacturing",
      "Good coordination, problem-solving and reporting skills",
      "Ability to independently manage production activities and manpower",
    ],
    environment:
      "Working on the manufacturing shop floor, handling production operations and coordinating with operators and other departments. Shift-based working may be required as per the plant schedule.",
    tags: ["Production", "Shop Floor", "5S", "Lean"],
  },
  {
    id: "design-engineer-press-tool",
    title: "Design Engineer – Press Tool",
    dept: "Design & Development",
    icon: Hammer,
    exp: "1–3 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical / Production / Tool & Die Engineering",
    location: "MIDC Walunj, Chhatrapati Sambhaji Nagar, Maharashtra",
    type: "Full-time",
    industry: "Tool & Die Manufacturing",
    hr: "vaibhavi",
    summary:
      "We are looking for a Design Engineer – Press Tool with 1–3 years of experience in press tool design and tool & die manufacturing. You will design and develop press tools, prepare 2D drawings and 3D models, and support manufacturing for accurate and efficient tool development.",
    responsibilities: [
      {
        items: [
          "Design and develop press tools: blanking, piercing, bending, forming, compound and progressive dies.",
          "Prepare 3D models, 2D drawings, tool layouts and detailed manufacturing drawings.",
          "Work on press tool design, die components and assemblies.",
          "Understand component drawings and customer requirements.",
          "Perform design calculations and ensure proper tool clearances and functionality.",
          "Apply strip layout, die layout and tool design principles.",
          "Coordinate with production and tool room teams during tool manufacturing.",
          "Support tool trials, troubleshooting and design modifications.",
          "Ensure design accuracy and manufacturing feasibility.",
          "Maintain engineering drawings and design documentation.",
        ],
      },
    ],
    skills: [
      "1–3 years of experience in press tool design",
      "Good knowledge of press tools and tool & die manufacturing",
      "Understanding of blanking, piercing, bending, forming and progressive dies",
      "Knowledge of strip layout, die clearance and press tool components",
      "Hands-on experience with AutoCAD, CATIA, Siemens NX or similar CAD",
      "Ability to read and interpret engineering drawings",
      "Basic knowledge of manufacturing processes and machining operations",
      "Good problem-solving and technical coordination skills",
    ],
    preferred:
      "Experience in a press tool manufacturing or tool room environment, sheet metal components and press tool development, tool assembly, trials and troubleshooting.",
    tags: ["Press Tool", "Progressive Die", "Strip Layout", "Tool & Die"],
  },
  {
    id: "production-engineer-machining",
    title: "Production Engineer (Machining)",
    dept: "Production & Quality",
    icon: Factory,
    exp: "3–5 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical or Production Engineering",
    location: "Chakan, Pune",
    type: "Full-time",
    hr: "reva",
    note: "Practical machining experience is compulsory. Candidates with only fabrication or SPM experience, without hands-on machining exposure, will not be considered. Email subject: Production Engineer – [Your Name].",
    summary:
      "We are looking for a Production Engineer with mandatory hands-on machining experience to manage daily machining operations, machine shop activities and shop-floor production, including production planning, machine utilisation and achieving production targets.",
    responsibilities: [
      {
        items: [
          "Handle daily machining and machine shop production activities.",
          "Execute production plans and achieve machine-wise production targets.",
          "Monitor machine utilisation, cycle time, productivity, rejection, rework and downtime.",
          "Coordinate with machine operators to ensure smooth production.",
          "Read and interpret engineering drawings, dimensions and tolerances.",
          "Ensure availability of raw materials, cutting tools, fixtures and machines.",
          "Coordinate with Quality and Maintenance teams to resolve production issues.",
          "Maintain daily production reports and MIS using MS Excel.",
          "Implement 5S, safety standards and productivity improvement activities.",
        ],
      },
    ],
    skills: [
      "3–5 years in production engineering / machine shop operations",
      "Hands-on machining experience is strictly mandatory",
      "Practical exposure to CNC / VMC machining (highly preferred)",
      "Strong understanding of machining processes, cutting tools, tooling and fixtures",
      "Ability to read and interpret engineering drawings and tolerances",
      "Experience in production planning, machine utilisation and shop-floor management",
      "Working knowledge of MS Excel and production reporting",
    ],
    preferred:
      "Machining + fabrication experience, or machining + Special Purpose Machine (SPM) manufacturing exposure.",
    tags: ["Machining", "CNC / VMC", "Production Planning", "MIS"],
  },
  {
    id: "senior-design-engineer-machining",
    title: "Senior Design Engineer – Machining & Tooling",
    dept: "Design & Development",
    icon: Ruler,
    exp: "5–8 years",
    qual: "B.E. / B.Tech in Mechanical Engineering",
    location: "Chakan, Pune",
    type: "Full-time",
    reportsTo: "Managing Director",
    hr: "reva",
    note: "Email subject: Senior Design Engineer – [Your Name].",
    summary:
      "We are looking for an experienced Senior Design Engineer with expertise in machining components, jigs, fixtures and tooling design to develop accurate, cost-effective and manufacturing-ready solutions.",
    responsibilities: [
      {
        items: [
          "Design and develop machining components, jigs, fixtures and tooling.",
          "Prepare 2D manufacturing drawings, 3D models, GD&T and tolerance specifications.",
          "Ensure design feasibility for CNC, VMC and HMC machining operations.",
          "Interpret customer drawings and resolve design-related production issues.",
          "Coordinate with Production, Quality and Tool Room teams.",
          "Improve designs for machining accuracy, cost reduction and cycle-time optimisation.",
        ],
      },
    ],
    skills: [
      "B.E. / B.Tech in Mechanical Engineering",
      "5–8 years in machining design, tooling, jigs or fixtures",
      "Strong knowledge of CNC, VMC and HMC machining processes",
      "Hands-on experience with GD&T, engineering drawings, tolerances and CAD software",
    ],
    tags: ["Jigs & Fixtures", "GD&T", "CNC / VMC", "Tooling"],
  },
  {
    id: "mechanical-design-engineer-spm",
    title: "Mechanical Design Engineer – SPM Machines",
    hr: "mrunal",
    dept: "Design & Development",
    icon: Bot,
    exp: "3+ years",
    qual: "Diploma / BE / B.Tech in Mechanical, Instrumentation or Automobile Engineering",
    type: "Full-time",
    industry: "Special Purpose Machines / Industrial Automation",
    summary:
      "We are looking for an experienced Mechanical Design Engineer with hands-on experience in the design and development of Special Purpose Machines (SPMs), industrial automation equipment and material handling systems, with practical exposure to machine design, 3D modelling, engineering drawings and execution support.",
    responsibilities: [
      {
        items: [
          "Design and develop mechanical systems and components for SPMs, considering project requirements, budgets and timelines.",
          "Work on SPMs, robotics, food processing machines, conveyors, pick-and-place systems, workstations, trolleys, assembly lines and material handling equipment.",
          "Prepare 2D engineering drawings, 3D models, assemblies and detailed design documentation using CAD software.",
          "Coordinate with senior design engineers and project teams on design progress and project status.",
          "Provide technical and execution support during machine manufacturing, assembly, testing and installation.",
          "Conduct design tests and experiments to improve machine performance, efficiency and reliability.",
          "Identify design-related problems and recommend suitable technical solutions.",
          "Ensure mechanical designs meet project specifications, engineering standards and safety requirements.",
          "Stay updated with the latest technologies, design methods and trends in mechanical engineering.",
        ],
      },
    ],
    skills: [
      "Minimum 3 years in mechanical design and machine development",
      "Proven experience in SPM design and development",
      "Hands-on proficiency in SolidWorks, Solid Edge, UG NX, CATIA and AutoCAD",
      "Strong understanding of mechanical design principles, materials, manufacturing processes and machine components",
      "Knowledge of engineering standards such as ASME, ASTM and ISO",
      "Strong analytical, troubleshooting and problem-solving skills",
      "Ability to evaluate performance, reliability and safety of mechanical designs",
      "Good communication and interpersonal skills",
    ],
    preferred:
      "Experience in SPM, industrial robotics, conveyor systems, assembly lines and automated machine design, with practical experience in complete machine development and execution support.",
    tags: ["SPM", "Machine Design", "SolidWorks / NX", "Automation"],
  },
];

/** Jobs shown on the website. Set  active: false  on a job to hide it without deleting. */
export const JOBS = ALL_JOBS.filter((j) => j.active !== false);