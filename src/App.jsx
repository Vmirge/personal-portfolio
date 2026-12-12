import React, { useState, useEffect, useMemo } from "react";
import {
  Home,
  User,
  Briefcase,
  Code2,
  Mail,
  Download,
  ArrowRight,
  Rocket,
  Award,
  Cpu,
  ShieldCheck,
  Database,
  Globe,
  Terminal,
  Phone,
  Copy,
  Check,
  Send,
  FileText,
  Printer,
  X,
  Menu,
  CheckCircle2,
  Layers,
  Sun,
  Moon,
} from "lucide-react";

const Github = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const Linkedin = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const PROFILE = {
  monogram: "VM.",
  firstName: "VAISHNAVI",
  lastName: "MIRGE.",
  eyebrow: "SOFTWARE & AI/ML DEVELOPER",
  availability: "Available for work",
  phone: "+91-8010237986",
  email: "vmirge10@gmail.com",
  linkedin: "https://www.linkedin.com/in/vaishnavi-mirge-a76667359/",
  github: "https://github.com/Vmirge",
  location: "Pune, Maharashtra, India",
  photo: "/profile.png",
  resumePdf: "/Vaishnavi_Mirge.pdf",
  summary:
    "Organized and motivated engineer seeking entry-level opportunities in web development and AI/ML-related roles. Strong practical experience from internship work and academic projects in frontend development and backend integration.",
  strengths: [
    "Problem-Solving",
    "Teamwork",
    "Time Management",
    "Quick Learner",
    "Adaptability",
  ],
  extracurricular: [
    "Volunteered in organizing departmental events and workshops; contributed to planning and coordination.",
    "Engaged in project-based learning including mini-projects, group assignments, and technical presentations.",
    "Participated in a practical cybersecurity workshop focused on network security, vulnerability analysis, and cyber-attack prevention.",
  ],
};

const NAV_ITEMS = [
  { id: "home", label: "HOME", icon: Home },
  { id: "about", label: "ABOUT", icon: User },
  { id: "work", label: "WORK", icon: Briefcase },
  { id: "skills", label: "SKILLS", icon: Code2 },
  { id: "contact", label: "CONTACT", icon: Mail },
];

const INTERNSHIPS = [
  {
    role: "Developer Intern",
    company: "Espial Solutions",
    period: "6 July 2026 – Present (6 Months)",
    current: true,
    highlights: [
      "Worked on real-world projects and end-to-end product backend development using Python and Flask.",
      "Built automation workflows with Selenium and Chrome extensions using Manifest V3.",
      "Contributed to the LinkSprig product and handled client demos while assisting clients with product demonstrations.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Mahayog E-Retail Pvt. Ltd.",
    period: "Jan 2026 – April 2026",
    current: false,
    highlights: [
      "Developed and maintained client websites using React.js, Next.js, Tailwind CSS, and Supabase.",
      "Built responsive, reusable UI components and integrated Supabase for authentication and backend services.",
    ],
  },
  {
    role: "AI/ML Intern",
    company: "CreativeArc Services Pvt. Ltd.",
    period: "Dec 2025 – March 2026",
    current: false,
    highlights: [
      "Completed industry-oriented training in AI/ML covering data preprocessing, feature engineering, visualization, and model evaluation using Python, Pandas, NumPy, Matplotlib, and Scikit-learn.",
      "Developed and presented the final capstone project 'ML Dashboard.'",
    ],
  },
  {
    role: "Web Application Development Intern",
    company: "Owntap Consultancy Services Pvt. Ltd., Beed",
    period: "June 2023 – July 2023",
    current: false,
    highlights: [
      "Gained hands-on experience in frontend development and basic backend integration for web applications.",
      "Built UI features, debugged cross-browser issues, and implemented responsive layouts using HTML, CSS, and Bootstrap.",
      "Collaborated on feature specifications, testing, and deployment.",
    ],
  },
];

const PROJECTS = [
  {
    id: "linksprig",
    title: "LinkSprig – B2B Prospect Discovery & Workflow Automation",
    tag: "PRODUCTION @ ESPIAL SOLUTIONS",
    description:
      "Engineered end-to-end backend services using Python and Flask, built automated browser workflows with Selenium, and developed Manifest V3 Chrome extensions while conducting live client demonstrations.",
    stack: ["Python", "Flask", "Selenium", "Manifest V3", "Web Automation"],
    github: "https://github.com/Vmirge",
  },
  {
    id: "terracore",
    title: "Terracore Global – Enterprise Agribusiness & Telemetry Platform",
    tag: "FEATURED REACT ARCHITECTURE",
    description:
      "High-clarity enterprise agribusiness and global export web application built with React.js and Tailwind CSS, featuring satellite telemetry metrics, vertical supply chains, and live field sensor monitoring.",
    stack: ["React.js", "Next.js", "Tailwind CSS", "Telemetry UI"],
    github: "https://github.com/Vmirge",
  },
  {
    id: "client-web",
    title: "Client Web Applications & Supabase Backend Integration",
    tag: "FULL-STACK WEB",
    description:
      "Architected responsive client websites with reusable UI components and optimized performance. Integrated Supabase for user authentication and structured database management.",
    stack: ["React.js", "Next.js", "Tailwind CSS", "Supabase"],
    github: "https://github.com/Vmirge",
  },
  {
    id: "qr-student",
    title: "QR-Based Student Identification & Verification System",
    tag: "WEB & DATABASE SYSTEMS",
    description:
      "Developed an automated QR code student identification and record management platform generating unique verification codes backed by PHP and SQLite storage.",
    stack: ["Python", "PHP", "SQLite", "HTML5", "CSS3", "XAMPP"],
    github: "https://github.com/Vmirge",
  },
  {
    id: "hostel-mgmt",
    title: "Hostel Management System",
    tag: "PYTHON DESKTOP GUI",
    description:
      "Built a Python GUI application utilizing structured file handling to manage student records, room allocations, and automated persistent data storage.",
    stack: ["Python", "GUI", "File Handling", "CRUD Operations"],
    github: "https://github.com/Vmirge",
  },
];

const SKILL_GROUPS = [
  {
    id: "web",
    label: "Frontend & Web",
    icon: Globe,
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Supabase",
      "Responsive Design",
    ],
  },
  {
    id: "backend",
    label: "Backend & Automation",
    icon: Terminal,
    items: [
      "Python",
      "Flask",
      "PHP",
      "SQL",
      "Selenium",
      "Web Automation",
      "Chrome Extensions (Manifest V3)",
      "REST API Integration",
    ],
  },
  {
    id: "aiml",
    label: "AI & Machine Learning",
    icon: Cpu,
    items: [
      "Machine Learning",
      "Supervised Learning",
      "Scikit-learn",
      "Data Preprocessing",
      "Feature Engineering",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Visualization",
    ],
  },
  {
    id: "db",
    label: "Databases & Tools",
    icon: Database,
    items: [
      "Git",
      "GitHub",
      "Supabase",
      "SQLite",
      "MySQL",
      "MongoDB",
      "CRUD Operations",
      "Database Management",
      "XAMPP",
    ],
  },
  {
    id: "security",
    label: "Cybersecurity & Analysis",
    icon: ShieldCheck,
    items: [
      "Vulnerability Assessment",
      "Malware Analysis",
      "SIEM",
      "IAM",
      "Threat Hunting",
      "Penetration Testing",
      "Static & Dynamic Analysis",
      "Splunk",
      "ServiceNow",
      "VirusTotal",
      "Burp Suite",
      "FTK Imager",
      "Volatility",
      "Process Monitor",
      "WHOIS",
      "Azure",
      "Check Point",
    ],
  },
];

const EDUCATION = [
  {
    degree:
      "Bachelor of Engineering (B.E.) in Artificial Intelligence and Machine Learning",
    institution: "Zeal College of Engineering and Research, Pune",
    period: "2024 – 2027 (Expected)",
    details:
      "Relevant Coursework: Machine Learning, Data Structures, Algorithms, Web Technologies",
  },
  {
    degree: "Diploma in Computer Science",
    institution: "Yashwantrao Chavan Institute of Polytechnic, Beed",
    period: "Completed May 2024",
    details:
      "Core computer science fundamentals, programming, and web development.",
  },
  {
    degree: "Secondary Schooling",
    institution: "DR Desarda Public School, Chhatrapati Sambhajinagar",
    period: "Completed",
    details: "Foundation in mathematics, science, and computing.",
  },
];

const CERTIFICATIONS = [
  {
    title: "Web Application Development Internship Certificate",
    issuer: "Owntap Consultancy Services Pvt. Ltd.",
  },
  {
    title: "Web Development Internship Certificate",
    issuer: "Mahayog E-Retail Pvt. Ltd.",
  },
  {
    title: "Artificial Intelligence & Machine Learning Internship Certificate",
    issuer: "CreativeArc Services Pvt. Ltd.",
  },
  {
    title: "Cybersecurity Workshop Certificate",
    issuer:
      "Network Security, Ethical Hacking Fundamentals, Vulnerability Assessment & Threat Awareness",
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("all");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom >= 220) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const displayedSkills = useMemo(() => {
    if (activeSkillTab === "all") return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.id === activeSkillTab);
  }, [activeSkillTab]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.message.trim()
    ) {
      return;
    }
    setFormSubmitted(true);
    setTimeout(() => {
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 300);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-indigo-600 selection:text-white overflow-x-hidden ${
        darkMode
          ? "bg-[#090D16] text-slate-100"
          : "bg-[#F8F9FB] text-slate-900"
      }`}
    >
      {/* Custom Styles, Typography & Print Rules */}
      <style>{`
        .font-display-condensed {
          font-family: 'Barlow Condensed', 'Impact', system-ui, sans-serif;
        }
        .font-mono-tech {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
        }
        .brand-gradient-light {
          background: linear-gradient(110deg, #0F172A 0%, #4F46E5 55%, #0284C7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .brand-gradient-dark {
          background: linear-gradient(110deg, #FFFFFF 0%, #818CF8 55%, #38BDF8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .bg-grid-light {
          background-image:
            linear-gradient(to right, rgba(79, 70, 229, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(79, 70, 229, 0.05) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .bg-grid-dark {
          background-image:
            linear-gradient(to right, rgba(99, 102, 241, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.06) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        @media print {
          body * { visibility: hidden; }
          #printable-resume, #printable-resume * { visibility: visible; }
          #printable-resume {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
            padding: 20px !important;
          }
        }
      `}</style>

      {/* LEFT FIXED VERTICAL SIDEBAR (DESKTOP) */}
      <aside
        className={`hidden lg:flex fixed top-0 left-0 bottom-0 w-64 border-r flex-col justify-between px-7 py-9 z-40 backdrop-blur-xl transition-colors duration-300 ${
          darkMode
            ? "bg-[#0B0F1A]/95 border-slate-800"
            : "bg-white/95 border-slate-200/90"
        }`}
      >
        {/* Top Monogram */}
        <div className="flex items-center justify-between">
          <a
            href="#home"
            className="inline-block font-display-condensed text-3xl font-extrabold tracking-wider text-indigo-600 dark:text-indigo-400 hover:opacity-80 transition-opacity"
          >
            {PROFILE.monogram}
          </a>
        </div>

        {/* Center Vertical Nav Rail with Circular Icon Badges */}
        <nav className="space-y-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center justify-between py-1 transition-all"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isActive
                        ? darkMode
                          ? "bg-indigo-600/20 border-indigo-400 text-indigo-400 shadow-[0_0_16px_rgba(99,102,241,0.35)]"
                          : "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/25"
                        : darkMode
                        ? "bg-slate-900 border-slate-800 text-slate-400 group-hover:border-slate-700 group-hover:text-slate-200"
                        : "bg-slate-50 border-slate-200 text-slate-500 group-hover:border-indigo-300 group-hover:text-indigo-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span
                    className={`font-mono-tech text-[11px] tracking-[0.2em] font-semibold transition-colors ${
                      isActive
                        ? darkMode
                          ? "text-white"
                          : "text-slate-900"
                        : darkMode
                        ? "text-slate-400 group-hover:text-slate-200"
                        : "text-slate-500 group-hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Right-aligned tiny indicator dot */}
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    isActive
                      ? "bg-indigo-600 dark:bg-indigo-400"
                      : "bg-transparent"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Bottom Download CV Button & Social Icons */}
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => setResumeModalOpen(true)}
            className={`w-full py-3 px-4 rounded-lg border font-mono-tech text-[11px] tracking-[0.18em] font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
              darkMode
                ? "border-indigo-500/50 bg-indigo-600/15 hover:bg-indigo-600/25 text-indigo-300"
                : "border-slate-900 bg-slate-900 hover:bg-slate-800 text-white shadow-xs"
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            DOWNLOAD CV
          </button>

          <div
            className={`flex items-center gap-5 ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-indigo-600 dark:hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#0A66C2] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="tel:+918010237986"
              aria-label="Phone"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </aside>

      {/* MOBILE TOP BAR */}
      <header
        className={`lg:hidden sticky top-0 z-50 backdrop-blur-xl border-b px-4 h-16 flex items-center justify-between transition-colors ${
          darkMode
            ? "bg-[#0B0F1A]/90 border-slate-800"
            : "bg-white/90 border-slate-200"
        }`}
      >
        <a
          href="#home"
          className="font-display-condensed text-2xl font-extrabold tracking-wider text-indigo-600 dark:text-indigo-400"
        >
          {PROFILE.monogram}
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={
              darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            className={`p-2 rounded-lg border text-xs font-medium ${
              darkMode
                ? "bg-slate-900 border-slate-700 text-amber-400"
                : "bg-slate-50 border-slate-200 text-slate-700"
            }`}
          >
            {darkMode ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setResumeModalOpen(true)}
            className={`px-3 py-1.5 rounded-lg font-mono-tech text-[10px] tracking-widest flex items-center gap-1.5 ${
              darkMode
                ? "border border-indigo-500/40 text-indigo-300"
                : "bg-slate-900 text-white"
            }`}
          >
            <Download className="w-3 h-3" />
            CV
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`p-2 rounded-lg border ${
              darkMode
                ? "border-slate-800 text-slate-200"
                : "border-slate-200 text-slate-700"
            }`}
            aria-label="Open Navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            className={`absolute top-16 left-0 right-0 border-b p-4 space-y-2 ${
              darkMode
                ? "bg-[#0B0F1A] border-slate-800"
                : "bg-white border-slate-200"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono-tech tracking-widest ${
                    darkMode
                      ? "text-slate-300 hover:bg-slate-900"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  {item.label}
                </a>
              );
            })}
          </div>
        )}
      </header>

      {/* RIGHT-EDGE VERTICAL SECTION DOT INDICATOR (DESKTOP) */}
      <div className="hidden xl:flex fixed right-7 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-40">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Jump to ${item.label}`}
              className={`rounded-full transition-all duration-300 ${
                isActive
                  ? "w-2.5 h-2.5 bg-indigo-600 dark:bg-indigo-400"
                  : darkMode
                  ? "w-2 h-2 border border-slate-600 hover:border-indigo-400"
                  : "w-2 h-2 border border-slate-400 hover:border-indigo-600"
              }`}
            />
          );
        })}
      </div>

      {/* MAIN CONTENT AREA (SHIFTED RIGHT OF THE 256PX SIDEBAR ON DESKTOP) */}
      <main
        className={`relative z-10 lg:pl-64 ${
          darkMode ? "bg-grid-dark" : "bg-grid-light"
        }`}
      >
        {/* TOP-RIGHT BAR: THEME SWITCHER + AVAILABLE FOR WORK PILL */}
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={
              darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            className={`hidden lg:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono-tech font-medium transition-all ${
              darkMode
                ? "bg-slate-900/90 border-slate-700 text-slate-200 hover:border-indigo-400"
                : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 shadow-2xs"
            }`}
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Light Mode
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                Dark Mode
              </>
            )}
          </button>

          <div
            className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-xs font-mono-tech ${
              darkMode
                ? "bg-slate-900/90 border-slate-800 text-slate-300"
                : "bg-white border-slate-200 text-slate-700 shadow-2xs"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {PROFILE.availability}
          </div>
        </div>

        {/* SECTION 1: HERO (TEMPLATE ARCHITECTURE WITH SLATE/INDIGO PALETTE) */}
        <section
          id="home"
          className="max-w-6xl mx-auto px-6 sm:px-10 pt-8 pb-16 lg:pt-12 lg:pb-20"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* LEFT HERO COLUMN: EYEBROW + GIANT CONDENSED NAME + BIO + DUAL BUTTONS */}
            <div className="lg:col-span-7 space-y-6">
              {/* Eyebrow Line */}
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-indigo-600 dark:bg-indigo-400" />
                <span className="font-mono-tech text-[11px] tracking-[0.28em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase">
                  {PROFILE.eyebrow}
                </span>
                <span className="h-[1.5px] w-8 bg-indigo-600 dark:bg-indigo-400" />
              </div>

              {/* Giant Condensed Display Headline */}
              <h1 className="font-display-condensed text-6xl sm:text-7xl xl:text-[88px] font-extrabold uppercase tracking-tight leading-[0.94]">
                <span
                  className={`block ${
                    darkMode ? "text-white" : "text-slate-900"
                  }`}
                >
                  {PROFILE.firstName}
                </span>
                <span
                  className={`block ${
                    darkMode ? "brand-gradient-dark" : "brand-gradient-light"
                  }`}
                >
                  {PROFILE.lastName}
                </span>
              </h1>

              {/* Subtitle with Highlighted Phrases */}
              <p
                className={`text-base sm:text-lg max-w-xl leading-relaxed ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                I build{" "}
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                  full-stack web applications
                </span>
                , Python automation workflows, and{" "}
                <span className="text-sky-600 dark:text-sky-400 font-semibold">
                  AI/ML solutions
                </span>{" "}
                at the intersection of clean architecture &amp; real-world impact.
              </p>

              {/* Dual Template Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#work"
                  className={`inline-flex items-center gap-3 px-6 py-3.5 rounded-lg font-mono-tech text-xs tracking-[0.18em] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25"
                      : "bg-slate-900 hover:bg-slate-800 text-white shadow-md shadow-slate-900/15"
                  }`}
                >
                  VIEW WORK
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg border font-mono-tech text-xs tracking-[0.18em] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? "border-slate-700 bg-slate-900 hover:border-indigo-400 text-slate-200"
                      : "border-slate-300 bg-white hover:border-slate-900 text-slate-800 shadow-2xs"
                  }`}
                >
                  GET IN TOUCH
                </a>
              </div>
            </div>

            {/* RIGHT HERO COLUMN: INDIGO-FRAMED PORTRAIT WITH FLOATING EXPERIENCE CARD */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <div className="relative w-full max-w-[350px] group">
                {/* Decorative Offset Frame */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-xl border transition-colors ${
                    darkMode
                      ? "border-indigo-500/35 bg-indigo-500/5"
                      : "border-indigo-600/25 bg-indigo-50/70"
                  }`}
                />

                {/* Accent Dots matching template */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-4 top-1/2 w-2 h-2 rounded-full bg-indigo-500"
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-5 bottom-16 w-1.5 h-1.5 rounded-full bg-sky-500"
                />

                {/* Framed Portrait Container */}
                <div
                  className={`relative rounded-xl border-2 overflow-hidden transition-shadow duration-300 ${
                    darkMode
                      ? "border-indigo-500/70 bg-slate-900 shadow-[0_24px_55px_-15px_rgba(0,0,0,0.8)]"
                      : "border-indigo-600/70 bg-[#F3F1EC] shadow-[0_24px_55px_-15px_rgba(15,23,42,0.18)]"
                  }`}
                >
                  {!imgFailed ? (
                    <img
                      src={PROFILE.photo}
                      alt="Vaishnavi Mirge"
                      onError={() => setImgFailed(true)}
                      className="w-full aspect-[4/4.6] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full aspect-[4/4.6] flex flex-col items-center justify-center p-6 text-center bg-slate-100 dark:bg-slate-900">
                      <span className="font-display-condensed text-4xl font-bold text-indigo-600 dark:text-indigo-400">
                        VM.
                      </span>
                      <p className="text-xs text-slate-500 mt-2">
                        Ensure <code>public/profile.png</code> exists
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom-Right Floating Experience Card (Template Style) */}
                <div
                  className={`mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-4 z-20 px-5 py-3.5 rounded-xl border backdrop-blur-xl shadow-lg ${
                    darkMode
                      ? "bg-slate-900/95 border-slate-700"
                      : "bg-white/95 border-slate-200"
                  }`}
                >
                  <div className="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400 leading-tight">
                    4 Internships
                  </div>
                  <div
                    className={`font-mono-tech text-[11px] mt-0.5 ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    Espial Solutions • LinkSprig
                  </div>
                </div>
              </div>

              {/* Realistic Floor Shadow Below Framed Portrait */}
              <div
                aria-hidden="true"
                className={`w-[75%] max-w-[270px] h-4 mt-8 rounded-full blur-lg pointer-events-none ${
                  darkMode ? "bg-black/80" : "bg-slate-900/20"
                }`}
              />
            </div>
          </div>

          {/* Center Scroll Indicator */}
          <div className="mt-12 flex items-center justify-center gap-3 text-slate-400">
            <span className="h-7 w-[1.5px] bg-gradient-to-b from-indigo-600 dark:from-indigo-400 to-transparent" />
            <span className="font-mono-tech text-[10px] tracking-[0.28em] uppercase">
              SCROLL
            </span>
          </div>
        </section>

        {/* SECTION 2: WHO I AM + 2x2 BENTO METRICS GRID */}
        <section
          id="about"
          className={`max-w-6xl mx-auto px-6 sm:px-10 py-16 border-t ${
            darkMode ? "border-slate-800/80" : "border-slate-200/90"
          }`}
        >
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: WHO I AM + Condensed Headline */}
            <div className="lg:col-span-4 space-y-3">
              <div className="font-mono-tech text-[11px] tracking-[0.26em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase">
                WHO I AM
              </div>
              <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold uppercase leading-[0.98] tracking-tight">
                <span
                  className={`block ${
                    darkMode ? "text-white" : "text-slate-900"
                  }`}
                >
                  CREATIVE MIND,
                </span>
                <span
                  className={`block ${
                    darkMode ? "brand-gradient-dark" : "brand-gradient-light"
                  }`}
                >
                  PRECISE CODE.
                </span>
              </h2>
            </div>

            {/* Middle Column: Bio + Espial Solutions & LinkSprig */}
            <div
              className={`lg:col-span-4 space-y-4 text-sm leading-relaxed ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              <p>
                Hey! I&apos;m{" "}
                <strong
                  className={darkMode ? "text-white" : "text-slate-900"}
                >
                  Vaishnavi
                </strong>{" "}
                — a final-year B.E. AI &amp; ML student at Zeal College of
                Engineering &amp; Research, Pune, focused on building fast React
                interfaces, Python/Flask backends, and automation systems.
              </p>
              <p>
                Currently working as a{" "}
                <strong className="text-indigo-600 dark:text-indigo-400">
                  Developer Intern at Espial Solutions
                </strong>
                , I develop end-to-end backend services in Python/Flask,
                Selenium workflows, and Manifest V3 Chrome extensions while
                contributing to{" "}
                <strong className="text-sky-600 dark:text-sky-400">
                  LinkSprig
                </strong>{" "}
                and leading live client product demonstrations.
              </p>

              <div className="pt-2">
                <a
                  href="#work"
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border font-mono-tech text-[11px] tracking-[0.16em] uppercase transition-colors ${
                    darkMode
                      ? "border-slate-800 bg-slate-900 hover:border-indigo-500/50 text-slate-200"
                      : "border-slate-300 bg-white hover:border-indigo-600 text-slate-800 shadow-2xs"
                  }`}
                >
                  EXPLORE EXPERIENCE
                  <User className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                </a>
              </div>
            </div>

            {/* Right Column: 2x2 Bento Stat Cards */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3.5">
              <div
                className={`p-4 rounded-xl border transition-colors flex items-center gap-3.5 ${
                  darkMode
                    ? "bg-slate-900/90 border-slate-800 hover:border-indigo-500/40"
                    : "bg-white border-slate-200 hover:border-indigo-300 shadow-2xs"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-600/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-lg font-extrabold">5+</div>
                  <div className="text-[11px] text-slate-500">Key Projects</div>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border transition-colors flex items-center gap-3.5 ${
                  darkMode
                    ? "bg-slate-900/90 border-slate-800 hover:border-indigo-500/40"
                    : "bg-white border-slate-200 hover:border-indigo-300 shadow-2xs"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-sky-600/10 border border-sky-600/20 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-lg font-extrabold">4</div>
                  <div className="text-[11px] text-slate-500">Internships</div>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border transition-colors flex items-center gap-3.5 ${
                  darkMode
                    ? "bg-slate-900/90 border-slate-800 hover:border-indigo-500/40"
                    : "bg-white border-slate-200 hover:border-indigo-300 shadow-2xs"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-600/10 border border-emerald-600/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold leading-tight">
                    Espial
                  </div>
                  <div className="text-[11px] text-slate-500">
                    LinkSprig Dev
                  </div>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border transition-colors flex items-center gap-3.5 ${
                  darkMode
                    ? "bg-slate-900/90 border-slate-800 hover:border-indigo-500/40"
                    : "bg-white border-slate-200 hover:border-indigo-300 shadow-2xs"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-600/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Rocket className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-lg font-extrabold">2027</div>
                  <div className="text-[11px] text-slate-500">B.E. AI &amp; ML</div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Strengths & Leadership Strip */}
          <div
            className={`mt-10 pt-8 border-t grid md:grid-cols-12 gap-6 items-center ${
              darkMode ? "border-slate-800/70" : "border-slate-200/80"
            }`}
          >
            <div className="md:col-span-5 flex flex-wrap gap-2">
              {PROFILE.strengths.map((s) => (
                <span
                  key={s}
                  className={`px-3 py-1.5 rounded-md border font-mono-tech text-[11px] ${
                    darkMode
                      ? "bg-slate-900 border-slate-800 text-slate-300"
                      : "bg-white border-slate-200 text-slate-700 shadow-2xs"
                  }`}
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="md:col-span-7 space-y-1.5">
              {PROFILE.extracurricular.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2 text-xs ${
                    darkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: WORK (INTERNSHIPS + SELECTED PROJECTS) */}
        <section
          id="work"
          className={`max-w-6xl mx-auto px-6 sm:px-10 py-16 border-t space-y-16 ${
            darkMode ? "border-slate-800/80" : "border-slate-200/90"
          }`}
        >
          {/* Internships */}
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.26em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase mb-2">
              EXPERIENCE TIMELINE
            </div>
            <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mb-8">
              INTERNSHIPS &amp;{" "}
              <span
                className={
                  darkMode ? "brand-gradient-dark" : "brand-gradient-light"
                }
              >
                ROLES.
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
              {INTERNSHIPS.map((intern, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-xl border transition-all duration-300 flex flex-col justify-between ${
                    darkMode
                      ? "bg-slate-900/90 border-slate-800 hover:border-indigo-500/45"
                      : "bg-white border-slate-200 hover:border-indigo-300 shadow-2xs"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono-tech text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                        {intern.period}
                      </span>
                      {intern.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-semibold">
                          CURRENT
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold">{intern.role}</h3>
                    <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 mt-0.5 mb-4">
                      {intern.company}
                    </p>
                    <ul
                      className={`space-y-2 text-xs leading-relaxed ${
                        darkMode ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {intern.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.26em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase mb-2">
              SELECTED BUILDS
            </div>
            <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mb-8">
              FEATURED{" "}
              <span
                className={
                  darkMode ? "brand-gradient-dark" : "brand-gradient-light"
                }
              >
                PROJECTS.
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className={`p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                    darkMode
                      ? "bg-slate-900/90 border-slate-800 hover:border-indigo-500/50"
                      : "bg-white border-slate-200 hover:border-indigo-300 shadow-2xs hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase">
                        {project.tag}
                      </span>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="text-slate-500 hover:text-indigo-600 dark:hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>

                    <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed mb-5 ${
                        darkMode ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap gap-1.5 pt-4 border-t ${
                      darkMode ? "border-slate-800" : "border-slate-100"
                    }`}
                  >
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 rounded border font-mono-tech text-[11px] ${
                          darkMode
                            ? "bg-slate-950 border-slate-800 text-slate-300"
                            : "bg-slate-50 border-slate-200 text-slate-700"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: SKILLS, EDUCATION & CERTIFICATIONS */}
        <section
          id="skills"
          className={`max-w-6xl mx-auto px-6 sm:px-10 py-16 border-t space-y-16 ${
            darkMode ? "border-slate-800/80" : "border-slate-200/90"
          }`}
        >
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.26em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase mb-2">
                  TECHNICAL ARSENAL
                </div>
                <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
                  SKILLS &amp;{" "}
                  <span
                    className={
                      darkMode ? "brand-gradient-dark" : "brand-gradient-light"
                    }
                  >
                    TOOLING.
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSkillTab("all")}
                  className={`px-3 py-1.5 rounded-lg font-mono-tech text-[11px] tracking-wider transition-colors ${
                    activeSkillTab === "all"
                      ? darkMode
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-900 text-white"
                      : darkMode
                      ? "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
                  }`}
                >
                  ALL
                </button>
                {SKILL_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveSkillTab(g.id)}
                    className={`px-3 py-1.5 rounded-lg font-mono-tech text-[11px] tracking-wider transition-colors ${
                      activeSkillTab === g.id
                        ? darkMode
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-900 text-white"
                        : darkMode
                        ? "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {g.label.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedSkills.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.id}
                    className={`p-6 rounded-xl border transition-colors ${
                      darkMode
                        ? "bg-slate-900/90 border-slate-800 hover:border-indigo-500/40"
                        : "bg-white border-slate-200 hover:border-indigo-300 shadow-2xs"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 mb-4 pb-3 border-b ${
                        darkMode ? "border-slate-800" : "border-slate-100"
                      }`}
                    >
                      <span className="w-8 h-8 rounded-lg bg-indigo-600/10 border border-indigo-600/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-mono-tech text-xs font-semibold tracking-wider uppercase">
                        {group.label}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className={`px-2.5 py-1 rounded border text-xs ${
                            darkMode
                              ? "bg-slate-950 border-slate-800 text-slate-300"
                              : "bg-slate-50 border-slate-200 text-slate-700"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono-tech text-[11px] tracking-[0.26em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase">
                ACADEMIC BACKGROUND
              </div>
              <h3 className="font-display-condensed text-3xl font-extrabold uppercase">
                EDUCATION
              </h3>
              <div className="space-y-3.5">
                {EDUCATION.map((edu, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-xl border ${
                      darkMode
                        ? "bg-slate-900/90 border-slate-800"
                        : "bg-white border-slate-200 shadow-2xs"
                    }`}
                  >
                    <div className="font-mono-tech text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
                      {edu.period}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold">
                      {edu.degree}
                    </h4>
                    <p
                      className={`text-xs mt-0.5 ${
                        darkMode ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {edu.institution}
                    </p>
                    <p className="text-xs text-slate-500 mt-2">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono-tech text-[11px] tracking-[0.26em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase">
                CREDENTIALS
              </div>
              <h3 className="font-display-condensed text-3xl font-extrabold uppercase">
                CERTIFICATIONS
              </h3>
              <div className="space-y-3.5">
                {CERTIFICATIONS.map((cert, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-xl border flex items-start gap-3 ${
                      darkMode
                        ? "bg-slate-900/90 border-slate-800"
                        : "bg-white border-slate-200 shadow-2xs"
                    }`}
                  >
                    <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm font-bold">{cert.title}</h4>
                      <p
                        className={`text-xs mt-0.5 ${
                          darkMode ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: CONTACT */}
        <section
          id="contact"
          className={`max-w-6xl mx-auto px-6 sm:px-10 py-16 border-t ${
            darkMode ? "border-slate-800/80" : "border-slate-200/90"
          }`}
        >
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.26em] text-indigo-600 dark:text-indigo-400 font-semibold uppercase mb-2">
                  GET IN TOUCH
                </div>
                <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
                  LET&apos;S{" "}
                  <span
                    className={
                      darkMode ? "brand-gradient-dark" : "brand-gradient-light"
                    }
                  >
                    CONNECT.
                  </span>
                </h2>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  Open to Software Engineering, Full-Stack Web Development, and
                  AI/ML opportunities. Reach out directly via email, phone, or
                  LinkedIn.
                </p>
              </div>

              <div className="space-y-3">
                <div
                  className={`p-4 rounded-xl border flex items-center justify-between gap-2 ${
                    darkMode
                      ? "bg-slate-900 border-slate-800"
                      : "bg-white border-slate-200 shadow-2xs"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <div>
                      <div className="font-mono-tech text-[10px] text-slate-400 uppercase">
                        Email
                      </div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`px-3 py-1.5 rounded-lg border font-mono-tech text-[11px] flex items-center gap-1.5 ${
                      darkMode
                        ? "border-slate-700 hover:border-indigo-400 text-slate-300"
                        : "border-slate-200 hover:border-slate-900 text-slate-700"
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        COPY
                      </>
                    )}
                  </button>
                </div>

                <div
                  className={`p-4 rounded-xl border flex items-center gap-3 ${
                    darkMode
                      ? "bg-slate-900 border-slate-800"
                      : "bg-white border-slate-200 shadow-2xs"
                  }`}
                >
                  <Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <div className="font-mono-tech text-[10px] text-slate-400 uppercase">
                      Phone
                    </div>
                    <a
                      href="tel:+918010237986"
                      className="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-300"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-xs font-mono-tech font-semibold transition-colors ${
                      darkMode
                        ? "bg-slate-900 border-slate-800 hover:border-indigo-500/50 text-slate-200"
                        : "bg-white border-slate-200 hover:border-indigo-300 text-slate-800 shadow-2xs"
                    }`}
                  >
                    <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                    LINKEDIN
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-xs font-mono-tech font-semibold transition-colors ${
                      darkMode
                        ? "bg-slate-900 border-slate-800 hover:border-indigo-500/50 text-slate-200"
                        : "bg-white border-slate-200 hover:border-indigo-300 text-slate-800 shadow-2xs"
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    GITHUB
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                className={`p-6 sm:p-8 rounded-xl border space-y-4 ${
                  darkMode
                    ? "bg-slate-900/95 border-slate-800"
                    : "bg-white border-slate-200 shadow-2xs"
                }`}
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono-tech text-[11px] text-slate-500 uppercase mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Recruiter / Hiring Manager"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none ${
                        darkMode
                          ? "bg-slate-950 border-slate-800 focus:border-indigo-500 text-white"
                          : "bg-slate-50 border-slate-200 focus:border-slate-900 text-slate-900"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[11px] text-slate-500 uppercase mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="name@company.com"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none ${
                        darkMode
                          ? "bg-slate-950 border-slate-800 focus:border-indigo-500 text-white"
                          : "bg-slate-50 border-slate-200 focus:border-slate-900 text-slate-900"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] text-slate-500 uppercase mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    placeholder="Software Developer / AI-ML Opportunity"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 focus:border-indigo-500 text-white"
                        : "bg-slate-50 border-slate-200 focus:border-slate-900 text-slate-900"
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] text-slate-500 uppercase mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Hello Vaishnavi, we would like to discuss..."
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 focus:border-indigo-500 text-white"
                        : "bg-slate-50 border-slate-200 focus:border-slate-900 text-slate-900"
                    }`}
                  />
                </div>

                {formSubmitted && (
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Message received! You can also reach me directly at{" "}
                    {PROFILE.email}.
                  </div>
                )}

                <button
                  type="submit"
                  className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-lg font-mono-tech text-xs tracking-[0.18em] font-semibold transition-all ${
                    darkMode
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          className={`border-t py-8 px-6 sm:px-10 text-xs font-mono-tech ${
            darkMode
              ? "border-slate-800/80 text-slate-500"
              : "border-slate-200 text-slate-500"
          }`}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <span
              className={`font-semibold ${
                darkMode ? "text-slate-300" : "text-slate-900"
              }`}
            >
              {PROFILE.monogram} VAISHNAVI MIRGE
            </span>
            <span>
              © {new Date().getFullYear()} All rights reserved. Built with
              React.
            </span>
          </div>
        </footer>
      </main>

      {/* RESUME MODAL */}
      {resumeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white text-slate-900 rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-800">
                <FileText className="w-4 h-4 text-slate-700" />
                Vaishnavi_Mirge.pdf — Curriculum Vitae
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumePdf}
                  download="Vaishnavi_Mirge.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(false)}
                  className="p-1.5 rounded-md text-slate-500 hover:bg-slate-200"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              id="printable-resume"
              className="p-6 sm:p-8 overflow-y-auto space-y-5 text-xs sm:text-sm leading-relaxed"
            >
              <div className="border-b border-slate-300 pb-4">
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  VAISHNAVI MIRGE
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  +91-8010237986 | vmirge10@gmail.com | LinkedIn:
                  linkedin.com/in/vaishnavi-mirge-a76667359 | GitHub:
                  github.com/Vmirge
                </p>
              </div>

              <div>
                <h3 className="font-bold uppercase text-xs tracking-wider text-slate-900 mb-1">
                  Professional Summary
                </h3>
                <p className="text-slate-700">{PROFILE.summary}</p>
              </div>

              <div>
                <h3 className="font-bold uppercase text-xs tracking-wider text-slate-900 mb-1.5">
                  Academic Qualifications
                </h3>
                <ul className="space-y-1.5 text-slate-700">
                  {EDUCATION.map((edu, i) => (
                    <li key={i}>
                      <strong>{edu.degree}</strong> — {edu.institution} (
                      {edu.period})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold uppercase text-xs tracking-wider text-slate-900 mb-1.5">
                  Internships &amp; Training
                </h3>
                <div className="space-y-3">
                  {INTERNSHIPS.map((intern, i) => (
                    <div key={i}>
                      <div className="font-bold text-slate-900">
                        {intern.role} — {intern.company} ({intern.period})
                      </div>
                      <ul className="list-disc pl-5 text-slate-700 space-y-0.5 mt-0.5">
                        {intern.highlights.map((h, hi) => (
                          <li key={hi}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold uppercase text-xs tracking-wider text-slate-900 mb-1.5">
                  Projects
                </h3>
                <ul className="space-y-1.5 text-slate-700">
                  <li>
                    <strong>LinkSprig (Espial Solutions)</strong> (Python,
                    Flask, Selenium, Manifest V3) — End-to-end backend,
                    automation workflows, Chrome extensions, and client demos.
                  </li>
                  <li>
                    <strong>Client Website Development</strong> (React.js,
                    Next.js, Tailwind CSS, Supabase) — Responsive client
                    websites with modern UI components and Supabase auth/DB.
                  </li>
                  <li>
                    <strong>Student Identification System Using QR Code</strong>{" "}
                    (Python, HTML, CSS, PHP, SQLite, XAMPP) — QR code-based
                    student verification and record management system.
                  </li>
                  <li>
                    <strong>Hostel Management System</strong> — Python-based
                    system (file handling + GUI) for student records and room
                    allocation.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold uppercase text-xs tracking-wider text-slate-900 mb-1">
                  Achievements &amp; Certifications
                </h3>
                <ul className="list-disc pl-5 text-slate-700 space-y-0.5">
                  {CERTIFICATIONS.map((c, i) => (
                    <li key={i}>
                      {c.title} — {c.issuer}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}