// 1. Dark / Light Mode Toggle (saved in localStorage)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

applyTheme(localStorage.getItem("portfolio-theme") || "dark");

themeToggle.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// 2. English / German Language Toggle (saved in localStorage)
const translations = {
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_contact: "Contact",
    nav_cv: "Download CV",
    hero_status: "Based in Frankfurt am Main · Open to Werkstudent Roles",
    hero_title: 'Engineering <span class="grad-text">data pipelines</span>,<br />reliable systems &amp; scalable workflows.',
    hero_sub: "Turning raw data into predictive models and running them on clean, containerized infrastructure.",
    hero_btn_projects: "Explore Projects",
    hero_btn_cv: "↓ Download Resume (PDF)",
    hero_contact_link: "Contact ↓",
    about_kicker: "01 / Introduction",
    about_title: "About Me",
    about_greeting: 'Hello, I\'m <span class="grad-text">Madhusudan Ambulkar</span>.',
    about_lead: "I'm currently pursuing my <strong>M.Sc. in High Integrity Systems</strong> at Frankfurt University of Applied Sciences, bridging the gap between data workflows and the infrastructure that keeps them running.",
    about_body: "Whether I'm building forecasting models and ETL pipelines, validating SQL schemas, or containerizing services with Docker, I focus on clean architecture, reproducibility, and reliable execution.",
    about_btn_cv: "↓ Download Full Resume (PDF)",
    journey_title: "Background & Milestones",
    journey_1_date: "Present · Frankfurt am Main",
    journey_1_title: "M.Sc. High Integrity Systems",
    journey_1_org: "Frankfurt University of Applied Sciences",
    journey_1_p1: "Specializing in system reliability, distributed architecture, containerization, and data-driven software systems.",
    journey_1_p2: "Co-architected a containerized R analytics microservice (Home Energy Coach) using Docker, Plumber REST API, and 38 automated unit tests.",
    journey_1_p3: "Applied statistical modeling, SQL schema design, and PlantUML architecture documentation across engineering projects.",
    journey_2_date: "Prior Experience · Software Support",
    journey_2_title: "Technical Software Support",
    journey_2_p1: "Managed sensitive healthcare billing and claims datasets using SQL to validate database schema updates and ensure regulatory compliance.",
    journey_2_p2: "Authored Standard Operating Procedures (SOPs) and troubleshooting playbooks that reduced incident escalation times by <strong>15%</strong>.",
    journey_2_p3: "Collaborated with engineering and operations teams to diagnose production software issues and maintain high service reliability.",
    proj_kicker: "02 / Engineering Work",
    proj_title: "Projects",
    proj_desc: "A mix of data science, ETL pipelines, and containerized services. Hover or tap the compact cards to view full details.",
    p1_badge: "Featured · Forecasting & Microservice",
    p1_title: "Home Energy Coach: Analytics Service",
    btn_github_repo: "GitHub Repo ↗",
    p1_b1: "Built and containerized the R analytics microservice for a 6-person High Integrity Systems team project using Docker and a Plumber REST API.",
    p1_b2: "Ingested live SMARD and UBA electricity data to forecast 3-hour low-carbon green windows using Harmonic ARIMA models.",
    p1_b3: "Verified service reliability with a full automated unit test suite and a 28-day rolling-origin live back-test.",
    p1_m1: "Unit Tests Passing",
    p1_m2: "3-Hour Window Overlap",
    p1_m3: "Rolling Live Back-Test",
    p2_badge: "Computer Vision · MQTT & ETL",
    p2_title: "AI Intruder Detection System",
    p2_summary: "End-to-end Python pipeline ingesting 40,000+ image and sensor records via MQTT with <strong>0.8965 mAP</strong> inference accuracy.",
    p2_m_records: "Records",
    p2_b1: "Developed an end-to-end Python pipeline to ingest, clean, and preprocess large-scale image and sensor datasets (40,000+ records) for predictive modelling.",
    p2_b2: "Implemented statistical feature engineering and evaluated model accuracy metrics to optimize inference performance (achieving 0.8965 mAP).",
    p2_b3: "Applied lightweight data messaging protocols (MQTT) and custom ETL logic to automate continuous data transfer and ingestion into centralized storage.",
    p3_badge: "Interactive Analytics · BI",
    p3_title: "ATM Financial & Transaction Dashboard",
    p3_summary: "Financial and transaction analytics dashboard built with Power BI DAX time-intelligence and Python Streamlit.",
    p3_b1: "Designed an interactive financial and transaction analytics dashboard tracking cash flow, volume trends, and regional ATM performance.",
    p3_b2: "Implemented DAX time-intelligence measures in Power BI alongside a Python Streamlit web interface for self-service exploration.",
    expand_hint: "Hover or tap for details",
    skills_kicker: "03 / Technical Capabilities",
    skills_title: "Skills & Engineering Stack",
    sk1_title: "Data Engineering & Pipelines",
    sk2_title: "DevOps, Containers & Infrastructure",
    sk3_title: "Data Science & Analytics",
    sk4_title: "Architecture & Operations",
    pill_core: "Core",
    pill_analytics: "Modeling & BI",
    pill_systems: "Systems",
    lang_title: "Languages",
    lang_en_name: "English",
    lang_en_sub: "Full Professional Proficiency",
    lang_de_name: "German",
    lang_de_sub: "Elementary · Actively Improving",
    contact_kicker: "04 / Contact",
    contact_title: "Let's Connect",
    contact_desc: "Interested in collaborating, discussing data and infrastructure challenges, or exploring how I can contribute to your engineering team? Feel free to reach out.",
    btn_copy_email: "Copy Email Address",
    copied_msg: "Copied:",
    footer_note: "Built from scratch & hosted on GitHub Pages"
  },
  de: {
    nav_about: "Über mich",
    nav_projects: "Projekte",
    nav_skills: "Fähigkeiten",
    nav_contact: "Kontakt",
    nav_cv: "Lebenslauf",
    hero_status: "Standort Frankfurt am Main · Offen für Werkstudentenstellen",
    hero_title: 'Entwicklung von <span class="grad-text">Datenpipelines</span>,<br />zuverlässigen Systemen &amp; skalierbaren Workflows.',
    hero_sub: "Rohdaten in prädiktive Modelle verwandeln und auf sauberer, containerisierter Infrastruktur betreiben.",
    hero_btn_projects: "Projekte ansehen",
    hero_btn_cv: "↓ Lebenslauf herunterladen (PDF)",
    hero_contact_link: "Kontakt ↓",
    about_kicker: "01 / Vorstellung",
    about_title: "Über mich",
    about_greeting: 'Hallo, ich bin <span class="grad-text">Madhusudan Ambulkar</span>.',
    about_lead: "Ich absolviere derzeit meinen <strong>M.Sc. in High Integrity Systems</strong> an der Frankfurt University of Applied Sciences und verbinde Daten-Workflows mit der Infrastruktur, auf der sie laufen.",
    about_body: "Ob Prognosemodelle und ETL-Pipelines, SQL-Schemavalidierung oder die Containerisierung von Services mit Docker: Mein Fokus liegt auf sauberer Architektur, Reproduzierbarkeit und zuverlässigem Betrieb.",
    about_btn_cv: "↓ Lebenslauf herunterladen (PDF)",
    journey_title: "Werdegang & Meilensteine",
    journey_1_date: "Aktuell · Frankfurt am Main",
    journey_1_title: "M.Sc. High Integrity Systems",
    journey_1_org: "Frankfurt University of Applied Sciences",
    journey_1_p1: "Spezialisierung auf Systemzuverlässigkeit, verteilte Architektur, Containerisierung und datengetriebene Softwaresysteme.",
    journey_1_p2: "Mitentwicklung eines containerisierten R-Analytics-Microservice (Home Energy Coach) mit Docker, Plumber REST API und 38 automatisierten Unit-Tests.",
    journey_1_p3: "Anwendung von statistischer Modellierung, SQL-Schemadesign und PlantUML-Architekturdokumentation in technischen Projekten.",
    journey_2_date: "Berufserfahrung · Software Support",
    journey_2_title: "Technical Software Support",
    journey_2_p1: "Verwaltung sensibler Abrechnungs- und Leistungsdaten im Gesundheitswesen mit SQL zur Validierung von Datenbank-Schema-Updates und Sicherstellung der Compliance.",
    journey_2_p2: "Erstellung von Standard Operating Procedures (SOPs) und Fehlerbehebungs-Leitfäden, wodurch Eskalationszeiten um <strong>15%</strong> reduziert wurden.",
    journey_2_p3: "Zusammenarbeit mit Engineering- und Operations-Teams zur Analyse von Produktionsfehlern und Sicherstellung einer hohen Systemzuverlässigkeit.",
    proj_kicker: "02 / Projekte",
    proj_title: "Ausgewählte Projekte",
    proj_desc: "Eine Kombination aus Data Science, ETL-Pipelines und containerisierten Services. Zum Öffnen der Details über die Karten fahren oder tippen.",
    p1_badge: "Highlight · Prognose & Microservice",
    p1_title: "Home Energy Coach: Analytics Service",
    btn_github_repo: "GitHub Repo ↗",
    p1_b1: "Entwicklung und Containerisierung des R-Analytics-Microservice für ein 6-köpfiges Teamprojekt mit Docker und einer Plumber REST API.",
    p1_b2: "Verarbeitung von Live-Stromdaten (SMARD und UBA) zur Prognose von 3-stündigen CO2-armen Zeitfenstern mittels Harmonic ARIMA.",
    p1_b3: "Absicherung der Zuverlässigkeit durch eine automatisierte Unit-Test-Suite und einen 28-tägigen Live-Backtest.",
    p1_m1: "Bestandene Unit-Tests",
    p1_m2: "3-Stunden-Trefferquote",
    p1_m3: "Live-Backtest-Zeitraum",
    p2_badge: "Computer Vision · MQTT & ETL",
    p2_title: "AI Intruder Detection System",
    p2_summary: "End-to-End-Python-Pipeline zur Verarbeitung von über 40.000 Bild- und Sensordaten via MQTT mit <strong>0.8965 mAP</strong> Genauigkeit.",
    p2_m_records: "Datensätze",
    p2_b1: "Entwicklung einer End-to-End-Python-Pipeline zum Einlesen, Bereinigen und Vorverarbeiten großer Bild- und Sensordatensätze (40.000+ Einträge).",
    p2_b2: "Umsetzung von statistischem Feature Engineering und Auswertung von Genauigkeitsmetriken zur Optimierung der Inferenzleistung (0.8965 mAP).",
    p2_b3: "Einsatz von MQTT und individueller ETL-Logik für den automatisierten Datentransfer in eine zentrale Speicherung.",
    p3_badge: "Interaktive Analytik · BI",
    p3_title: "ATM Financial & Transaction Dashboard",
    p3_summary: "Finanz- und Transaktions-Dashboard entwickelt mit Power BI DAX Time-Intelligence und Python Streamlit.",
    p3_b1: "Entwurf eines interaktiven Dashboards zur Analyse von Cashflow, Transaktionsvolumen und regionaler ATM-Performance.",
    p3_b2: "Implementierung von DAX Time-Intelligence-Kennzahlen in Power BI sowie einer Python-Streamlit-Oberfläche zur Datenexploration.",
    expand_hint: "Für Details bewegen oder tippen",
    skills_kicker: "03 / Technische Kompetenzen",
    skills_title: "Fähigkeiten & Tech-Stack",
    sk1_title: "Data Engineering & Pipelines",
    sk2_title: "DevOps, Container & Infrastruktur",
    sk3_title: "Data Science & Analytik",
    sk4_title: "Architektur & Betrieb",
    pill_core: "Fokus",
    pill_analytics: "Modellierung & BI",
    pill_systems: "Systeme",
    lang_title: "Sprachen",
    lang_en_name: "Englisch",
    lang_en_sub: "Verhandlungssicher",
    lang_de_name: "Deutsch",
    lang_de_sub: "Grundkenntnisse · Aktiv im Ausbau",
    contact_kicker: "04 / Kontakt",
    contact_title: "Kontakt aufnehmen",
    contact_desc: "Interesse an einer Zusammenarbeit, dem Austausch über Daten- und Infrastrukturthemen oder einer Verstärkung für Ihr Engineering-Team? Schreiben Sie mir gerne.",
    btn_copy_email: "E-Mail-Adresse kopieren",
    copied_msg: "Kopiert:",
    footer_note: "Von Grund auf entwickelt & auf GitHub Pages gehostet"
  }
};

const langToggle = document.getElementById("langToggle");
let currentLang = localStorage.getItem("portfolio-lang") || "en";

function applyLanguage(lang) {
  currentLang = lang;
  htmlEl.setAttribute("lang", lang);
  langToggle.textContent = lang === "en" ? "DE" : "EN";
  localStorage.setItem("portfolio-lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

applyLanguage(currentLang);

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "de" : "en");
});

// 3. Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// 4. Highlight active section in navbar on scroll
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
  let currentId = "";
  const scrollPos = window.scrollY + 140;

  sections.forEach((section) => {
    if (scrollPos >= section.offsetTop) {
      currentId = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${currentId}`);
  });
});

// 5. Repeating Scroll-Reveal Animations
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => observer.observe(el));

// 6. Click/Tap & Keyboard Toggle for Compact Project Cards
document.querySelectorAll(".compact-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    card.classList.toggle("expanded");
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("expanded");
    }
  });
});

// 7. Copy Email to Clipboard
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.getAttribute("data-email");
  const prefix = translations[currentLang].copied_msg;
  try {
    await navigator.clipboard.writeText(email);
    copyFeedback.textContent = `${prefix} ${email}`;
  } catch {
    copyFeedback.textContent = email;
  }
  setTimeout(() => {
    copyFeedback.textContent = "";
  }, 3000);
});

// 8. Dynamic Footer Year
document.getElementById("year").textContent = new Date().getFullYear();