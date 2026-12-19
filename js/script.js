/* ==========================================================================
   SHEHRYAR AHMAD KHALIL — PORTFOLIO ENGINE
   Powered by Motion (Framer Motion JS Runtime v11) + Lenis Smooth Scroll
   ========================================================================== */

import { animate, scroll, inView } from 'https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm';

let lenisInstance = null;
let projectScrollCleanups = [];
let sectionScrollCleanups = [];
let lastMobileState = window.innerWidth <= 860;

const PROJECTS = [
  {
    id: 'lumina-fyp',
    index: '01',
    badge: 'FLAGSHIP FYP · LIVE',
    title: 'LUMINA — AI Career & Learning Platform',
    categoryLabel: 'AI PLATFORM & FULL-STACK',
    filter: 'ml',
    liveUrl: 'https://lumina-v2-coral.vercel.app/',
    githubUrl: 'https://github.com/Shehrya670',
    thumb: 'images/projects/lumina-fyp.jpg',
    summary:
      'Live Final Year Project at COMSATS University Islamabad — an end-to-end 6-stage AI career & learning platform (Onboard → Discover → Assess → Plan → Master → Get Hired) combining explainable RIASEC & ESCO/O*NET career matching across 894 roles, adaptive Skills Intelligence & Gap Radar, Socratic Qwen 2.5 3B AI tutoring, and Google Gemini mock interviews.',
    highlights: [
      'Explainable Career Discovery matching learners across 894 ESCO/O*NET roles via RIASEC profiles with transparent rationale.',
      'Skills Intelligence & Gap Radar with adaptive AI skill assessments benchmarking verified job-readiness.',
      'Socratic AI Tutor powered by Qwen 2.5 3B on Modal vLLM & Groq AI, plus behavioral & technical AI Mock Interviews via Google Gemini.',
      'Full-stack production architecture built with Next.js 16, TypeScript, Tailwind CSS, PostgreSQL, Drizzle ORM, Moodle LMS, Firebase, and AWS EC2.'
    ],
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Modal vLLM', 'Qwen 2.5', 'Google Gemini', 'Groq AI', 'Moodle LMS', 'AWS EC2']
  },
  {
    id: 'auto-lens',
    index: '02',
    badge: 'FLAGSHIP · CI/CD',
    title: 'Auto-Lens CI/CD Platform',
    categoryLabel: 'FULL-STACK & DEVOPS',
    filter: 'fullstack',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/Auto-lensW',
    thumb: 'images/projects/auto-lens.jpg',
    summary:
      'Full-stack automotive listing platform engineered with React, Node.js/Express, and PostgreSQL, backed by an automated Jenkins CI/CD pipeline, Docker Compose orchestration on AWS EC2, and 15 Selenium/Pytest end-to-end tests.',
    highlights: [
      'Containerized React frontend, Express API, and PostgreSQL database via Docker Compose.',
      'Automated 6-stage Jenkinsfile pipeline: Checkout → Docker Build → EC2 Deploy → Health Check → Selenium Test → Report.',
      '15 automated Selenium + Pytest functional test suites verifying UI and API reliability before release.',
      'Automated containerized deployment architecture on AWS EC2 with zero-manual-intervention rollouts.'
    ],
    stack: ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Jenkins', 'AWS EC2', 'Selenium']
  },
  {
    id: 'sql-warehouse',
    index: '03',
    badge: 'FLAGSHIP · DATA',
    title: 'Advance SQL Data Warehouse',
    categoryLabel: 'DATA ENGINEERING & SQL',
    filter: 'data',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/Advance-SQL-Data-Warehouse-Analytics',
    thumb: 'images/projects/sql-warehouse.jpg',
    summary:
      'Industry-grade PostgreSQL Data Warehouse & Analytics suite implementing Medallion Architecture (Bronze → Silver → Gold), Star Schema fact & dimension tables, raw ERP/CRM ETL pipelines, and executive SQL KPI reporting.',
    highlights: [
      'Designed end-to-end Bronze (raw), Silver (cleaned/standardized), and Gold (analytics-ready) schemas in PostgreSQL.',
      'Integrated multi-source ERP & CRM datasets into Star Schema fact and dimension tables.',
      'Authored advanced SQL window functions, cumulative cohort reports, and customer/product segmentation views.',
      'Automated data validation, deduplication, and business KPI generation scripts.'
    ],
    stack: ['PostgreSQL', 'PL/pgSQL', 'Medallion ETL', 'Star Schema', 'Data Modeling', 'SQL Analytics']
  },
  {
    id: 'fraudshield',
    index: '04',
    badge: 'PRODUCTION ML',
    title: 'FraudShield Mobile Detection',
    categoryLabel: 'MACHINE LEARNING & API',
    filter: 'ml',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/Financial_Fraud_Mobile',
    thumb: 'images/projects/fraudshield.jpg',
    summary:
      'Flask inference API and monitoring dashboard serving a LightGBM fraud-detection pipeline trained on PaySim mobile money transactions — built with time-ordered splits, tuned decision thresholds, and strict Pydantic validation.',
    highlights: [
      'Unified scikit-learn + LightGBM Pipeline serialized to models/pipeline.joblib so training and serving share identical preprocessing.',
      'Time-ordered train/validation/test split by step with zero post-transaction leakage fields.',
      'Validation-tuned decision threshold evaluated on ROC-AUC, PR-AUC, F1, FPR, and FNR.',
      'Strict Pydantic payload validation returning 400 errors on malformed requests + pytest coverage.'
    ],
    stack: ['Python', 'LightGBM', 'Scikit-Learn', 'Flask', 'Pydantic', 'Pytest', 'PaySim']
  },
  {
    id: 'ecommerce-analytics',
    index: '05',
    badge: '25 D3 CHARTS',
    title: 'E-Commerce Customer Analytics',
    categoryLabel: 'DATA VISUALIZATION & BI',
    filter: 'data',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/ecommerce-customer-analytics',
    thumb: 'images/projects/ecommerce-analytics.jpg',
    summary:
      'Interactive web-based D3.js v7 analytics engine analyzing 3,900 e-commerce transactions across 19 dimensions — featuring 25 responsive SVG charts, real-time cross-filters, Gaussian KDE/Q-Q plots, and dynamic K-Means clustering.',
    highlights: [
      '25 custom responsive SVG visualizations built directly in D3.js v7 with animated transitions and grid scaling.',
      'Real-time global sidebar filters (Gender, Season, Category, Subscription, dual-handle Age Range slider).',
      'Statistical normality module with empirical histograms, Gaussian PDF overlays, Normal Q-Q plots, and KDE curves.',
      'Interactive K-Means customer segmentation slider (K = 2 to K = 8) updating cluster encodings live.'
    ],
    stack: ['D3.js v7', 'JavaScript', 'HTML5', 'CSS3', 'K-Means', 'Gaussian KDE', 'SVG']
  },
  {
    id: 'zameen-predict',
    index: '06',
    badge: 'END-TO-END ML',
    title: 'ZameenPredict Price Estimator',
    categoryLabel: 'MACHINE LEARNING & SCRAPING',
    filter: 'ml',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/house-price-prediction',
    thumb: 'images/projects/zameen-predict.jpg',
    summary:
      'End-to-end real estate price prediction pipeline that scrapes Lahore property listings from Zameen.com via multi-threaded Python, benchmarks XGBoost & CatBoost regressors, and serves live estimates in a Flask web UI.',
    highlights: [
      'Multi-threaded web scraper extracting structured Lahore real estate features into clean CSV datasets.',
      'Benchmarked Linear, Tree-based, XGBoost, and CatBoost regression models with cross-validation.',
      'Exported serialized best_model.pkl + locations.json powering a real-time Flask /predict endpoint.',
      'Clean web frontend enabling instant property valuation by locality, area size, bedrooms, and baths.'
    ],
    stack: ['Python', 'XGBoost', 'CatBoost', 'Flask', 'Web Scraping', 'Scikit-Learn', 'Pandas']
  },
  {
    id: 'weather-dashboard',
    index: '07',
    badge: 'LIVE WEB APP',
    title: 'Weather Telemetry Dashboard',
    categoryLabel: 'FULL-STACK & WEB UI',
    filter: 'fullstack',
    liveUrl: 'https://weather-dashboard-mu-one.vercel.app',
    githubUrl: 'https://github.com/Shehrya670/Weather-Dashboard',
    thumb: 'images/projects/weather-dashboard.jpg',
    summary:
      'Responsive real-time weather analytics dashboard delivering live atmospheric conditions, temperature telemetry, humidity, wind metrics, and instant city search — deployed live on Vercel.',
    highlights: [
      'Real-time weather API integration with instant city search and dynamic atmospheric status cards.',
      'Clean responsive CSS layout engineered for fast loading across desktop and mobile viewports.',
      'Live production deployment hosted on Vercel with seamless continuous updates.'
    ],
    stack: ['JavaScript', 'CSS3', 'HTML5', 'REST API', 'Vercel']
  },
  {
    id: 'heartsense-ai',
    index: '08',
    badge: 'CLINICAL ML',
    title: 'HeartSense AI Risk Classifier',
    categoryLabel: 'MACHINE LEARNING & HEALTH',
    filter: 'ml',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/HeartSense-AI',
    thumb: 'images/projects/heartsense-ai.jpg',
    summary:
      'Clinical machine learning pipeline trained on 5,000+ patient records (cardio_train) to predict cardiovascular disease risk using R and Scikit-Learn — benchmarking Logistic Regression, Random Forest, and SVM with class imbalance handling and ROC-AUC optimization.',
    highlights: [
      'Trained classification models on 5,000+ patient records with feature selection and class imbalance handling.',
      'Multi-model benchmarking across Logistic Regression, Random Forest, Decision Tree, and SVM.',
      'Hyperparameter tuning evaluated thoroughly via Accuracy, Precision, Recall, F1-score, and AUC-ROC.'
    ],
    stack: ['Python', 'R', 'Scikit-Learn', 'Random Forest', 'SVM', 'ROC-AUC']
  },
  {
    id: 'gluco-ai',
    index: '09',
    badge: 'HEALTHCARE AI',
    title: 'GlucoAI Diabetes Prediction',
    categoryLabel: 'MACHINE LEARNING & HEALTH',
    filter: 'ml',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/GlucoAI',
    thumb: 'images/projects/gluco-ai.jpg',
    summary:
      'Predictive healthcare classification pipeline on the Pima Indians Diabetes benchmark using Scikit-Learn — analyzing glucose, BMI, insulin, age, and blood pressure for early diabetes risk detection.',
    highlights: [
      'Structured diagnostic EDA and missing-value imputation on clinical measurements.',
      'Trained and compared multiple Scikit-Learn classifiers to identify the optimal early-detection model.',
      'Reproducible Jupyter Notebook workflow with visual confusion matrices and feature importance.'
    ],
    stack: ['Python', 'Scikit-Learn', 'Jupyter', 'Pandas', 'Matplotlib', 'Classification']
  },
  {
    id: 'mobile-price-prediction',
    index: '10',
    badge: '92% ACCURACY',
    title: 'Mobile Price Prediction System',
    categoryLabel: 'MACHINE LEARNING & ANALYTICS',
    filter: 'ml',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/MobilePhoneAnalysis',
    thumb: 'images/projects/mobile-price.jpg',
    summary:
      'Multi-class classification pipeline predicting smartphone price tiers from hardware specifications — benchmarking Decision Tree, KNN, and Random Forest models to achieve 92% classification accuracy with an inference dashboard.',
    highlights: [
      'Engineered hardware feature pipelines covering RAM, battery capacity, camera specs, and display resolution.',
      'Evaluated Decision Tree, K-Nearest Neighbors (KNN), and Random Forest multi-class classifiers.',
      'Achieved 92% classification accuracy backed by cross-validation and confusion matrix diagnostics.',
      'Delivered an interactive inference dashboard for real-time smartphone tier estimation.'
    ],
    stack: ['Python', 'Scikit-Learn', 'Random Forest', 'KNN', 'Decision Tree', 'Feature Engineering']
  },
  {
    id: 'pakwheels-analysis',
    index: '11',
    badge: '10,000+ LISTINGS',
    title: 'PakWheels Vehicle Market Analysis',
    categoryLabel: 'DATA ANALYTICS & POWER BI',
    filter: 'data',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670/pakwheels_analysis',
    thumb: 'images/projects/pakwheels.jpg',
    summary:
      'Automotive market intelligence study analyzing 10,000+ Pakistani vehicle listings with Python and multivariate regression modeling to quantify resale value influencers, paired with an interactive stakeholder Power BI dashboard.',
    highlights: [
      'Cleaned and structured 10,000+ PakWheels vehicle listings across make, model year, mileage, city, and engine specs.',
      'Applied regression modeling to quantify depreciation curves and resale value drivers across brands.',
      'Built an interactive Power BI dashboard enabling stakeholders to filter pricing trends by city and manufacturer.'
    ],
    stack: ['Python', 'Pandas', 'Regression', 'Power BI', 'EDA', 'Market Analytics']
  },
  {
    id: 'shopping-mall-bi',
    index: '12',
    badge: 'BUSINESS INTELLIGENCE',
    title: 'Shopping Mall Sales Dashboard',
    categoryLabel: 'POWER BI & DAX PIPELINE',
    filter: 'data',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670',
    thumb: 'images/projects/mall-bi.jpg',
    summary:
      'End-to-end Business Intelligence pipeline combining Pandas preprocessing with an executive Power BI dashboard — featuring custom DAX KPIs for YoY revenue growth, footfall analytics, basket size, and branch drill-through filtering.',
    highlights: [
      'Transformed raw multi-branch retail transaction sheets using Pandas ETL into clean analytical models.',
      'Authored custom DAX measures tracking YoY revenue growth, customer footfall, and average basket size.',
      'Built interactive drill-through views filtered by mall branch, product category, payment method, and time period.'
    ],
    stack: ['Power BI', 'DAX', 'Pandas', 'Excel', 'ETL', 'KPI Modeling']
  },
  {
    id: 'retail-store-sales',
    index: '13',
    badge: 'AWS SAGEMAKER',
    title: 'Store Sales Prediction (AWS)',
    categoryLabel: 'CLOUD ML & FORECASTING',
    filter: 'data',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670',
    thumb: 'images/projects/retail-sales.jpg',
    summary:
      'Cloud-integrated retail sales forecasting workflow built with Python, Scikit-learn, AWS S3, and Amazon SageMaker — combining historical sales preprocessing, feature engineering, seasonal decomposition, and regression forecasting.',
    highlights: [
      'Built an end-to-end retail sales forecasting pipeline using historical sales data, outlier detection, and feature engineering.',
      'Integrated training datasets and model workflows with AWS S3 and Amazon SageMaker.',
      'Performed seasonal trend decomposition and regression-based revenue forecasting.'
    ],
    stack: ['Python', 'Scikit-Learn', 'AWS S3', 'Amazon SageMaker', 'Pandas', 'Forecasting']
  },
  {
    id: 'hospital-readmission',
    index: '14',
    badge: '101K+ ENCOUNTERS',
    title: 'Hospital Readmission Prediction',
    categoryLabel: 'CLINICAL ML & SHAP',
    filter: 'ml',
    liveUrl: null,
    githubUrl: 'https://github.com/Shehrya670',
    thumb: 'images/projects/hospital-readmission.jpg',
    summary:
      'Large-scale 30-day diabetic inpatient readmission study on the UCI Diabetes 130-US Hospitals dataset (~101,766 patient encounters) — benchmarking 8 model families including XGBoost, LightGBM, CatBoost, MLP, and stacking with SHAP explainability.',
    highlights: [
      'Modeled 30-day hospital readmission risk across ~101,766 patient encounters from 130 US hospitals.',
      'Benchmarked Logistic Regression, Random Forest, Extra Trees, XGBoost, LightGBM, CatBoost, MLP, and stacking ensembles.',
      'Conducted hyperparameter tuning, probability calibration, and SHAP feature attribution analysis.',
      'Evaluated model calibration and discrimination rigorously via ROC-AUC, PR-AUC, and Brier score.'
    ],
    stack: ['Python', 'Scikit-Learn', 'XGBoost', 'LightGBM', 'CatBoost', 'SHAP', 'Stacking']
  }
];

const BENTO_TRACKS = {
  experience: {
    metric: '5 Months · 2 Roles',
    sub: 'Industry Track · Decimal Solutions & Qaswa Industries Pvt. Ltd.',
    title: 'Data Science & Python ERP Internships',
    desc: 'Hands-on industry experience across applied machine learning, Hugging Face NLP/LLM workflows, and Python-based Odoo/Oracle ERP automation.',
    roles: [
      {
        title: 'Data Science Intern',
        org: 'Decimal Solutions',
        period: 'Sep – Nov 2026 · 3 Mos',
        summary:
          'Completed a 3-month applied ML & Python analytics internship — cleaning/exploring structured datasets with Pandas & NumPy, evaluating Scikit-learn models, and building REST API + Hugging Face NLP/LLM workflows.'
      },
      {
        title: 'Python & ERP Development Intern',
        org: 'Qaswa Industries Pvt. Ltd. · Hattar, Pakistan',
        period: 'Jul – Aug 2026 · 2 Mos',
        summary:
          'Developed Python customizations in Odoo within an Oracle-backed ERP environment, supporting automated enterprise workflows and business-process integration.'
      }
    ]
  },
  education: {
    metric: 'BS Data Science',
    sub: 'Academic Track · COMSATS University Islamabad (2023 – 2027)',
    title: 'Data Science Foundation & Campus Leadership',
    desc: 'Specializing in Machine Learning, Deep Learning & ANN, Data Warehousing, Big Data Analytics, and Business Intelligence while leading campus tech events.',
    bullets: [
      'Final Year Project (LUMINA): Live AI career & learning platform (<a href="https://lumina-v2-coral.vercel.app/" target="_blank" rel="noopener noreferrer" style="color:var(--mint); text-decoration:underline;">lumina-v2-coral.vercel.app ↗</a>) built with Next.js 16, Qwen 2.5 3B on Modal vLLM & Groq, Google Gemini, and 894 ESCO/O*NET roles.',
      'Core coursework: Machine Learning, Deep Learning & ANN, Data Mining, Statistical Methods, Data Warehousing & BI.',
      'Event Management Team Member — TEDx CUI & PSYWSC (2023–2024): Coordinated academic/tech events with 800+ attendees.',
      'Active member of IEEE Computer Society, Data Science Society, and Google Developer Group.'
    ]
  }
};

const FOOTPRINT_DATA = [
  { label: 'Auto-Lens', core: 88, surface: 95 },
  { label: 'SQL DWH', core: 94, surface: 76 },
  { label: 'FraudML', core: 92, surface: 82 },
  { label: '101K UCI', core: 96, surface: 80 },
  { label: 'E-Com D3', core: 84, surface: 90 },
  { label: 'LUMINA', core: 90, surface: 86 }
];

const CERTIFICATIONS = [
  { name: 'Supervised ML: Regression & Classification', issuer: 'DeepLearning.AI · Stanford' },
  { name: 'Machine Learning with Python: Real-World Models', issuer: 'IBM · Coursera' },
  { name: 'Introduction to Retrieval-Augmented Generation (RAG)', issuer: 'Duke University' },
  { name: 'Generative AI: Elevate Your Data Science Career', issuer: 'IBM · Coursera' },
  { name: 'AWS Cloud Technology & Services Concepts', issuer: 'DataCamp' },
  { name: 'Scikit-Learn for Classification & Regression ML', issuer: 'Coursera' },
  { name: 'Data Science Methodology & Essential Tools', issuer: 'IBM · Coursera' },
  { name: 'Infyma AI Hackathon & Power BI Mastery', issuer: 'INFYMA · Microsoft Learn' }
];

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLenisSmoothScroll();
  initMobileDrawer();
  renderProjects('all');
  initProjectFilters();
  initBentoInteractions();
  initFaqAccordion();
  initDeepDiveClicks();
  initCommandPalette();
  initModalEvents();
  initContactForm();
  initLiveClock();
  initMotionScrollEffects();
  bindSectionScrollAnimations();
  initCursorGlow();

  // Re-bind scroll motion cleanly if viewport crosses mobile breakpoint
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nowMobile = window.innerWidth <= 860;
      if (nowMobile !== lastMobileState) {
        lastMobileState = nowMobile;
        bindProjectScrollAnimations();
        bindSectionScrollAnimations();
      }
      if (lenisInstance) lenisInstance.resize();
    }, 180);
  });
});

/* ==========================================================================
   LENIS SMOOTH SCROLL (TUNED INERTIA ACROSS EVERY SECTION + ANCHORS)
   ========================================================================== */

function scrollToSection(targetEl) {
  if (!targetEl) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(targetEl, {
      offset: -68,
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });
  } else {
    const top = targetEl.getBoundingClientRect().top + window.scrollY - 68;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function initLenisSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (!prefersReduced && isFinePointer && typeof window.Lenis !== 'undefined') {
    lenisInstance = new window.Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Smooth anchor scrolling across every section link (#top, #about, #capabilities, #projects, #experience, #faq, #contact)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        scrollToSection(targetEl);
      }
    });
  });
}

/* ==========================================================================
   MOBILE NAVIGATION DRAWER
   ========================================================================== */

function initMobileDrawer() {
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileDrawerClose');
  const backdrop = document.getElementById('mobileDrawer');
  if (!openBtn || !backdrop) return;

  const openDrawer = () => {
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();
  };

  const closeDrawer = () => {
    if (!backdrop.classList.contains('open')) return;
    openBtn.focus({ preventScroll: true });
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
  };

  openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDrawer();
  });

  backdrop.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   MOTION (FRAMER MOTION v11) GLOBAL SCROLL PROGRESS + ACTIVE HEADER NAV
   ========================================================================== */

function initMotionScrollEffects() {
  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.mini-nav a');
  const sections = ['about', 'capabilities', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  // Scroll-linked top mint progress bar
  if (progressBar) {
    scroll(animate(progressBar, { scaleX: [0, 1] }, { ease: 'linear' }));
  }

  // Header glassmorphism + active nav highlight
  const onScroll = () => {
    const scrollTop = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 36);
    }

    let activeId = '';
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.42 && rect.bottom >= 120) {
        activeId = sec.id;
      }
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   MOTION SCROLL-LINKED CHOREOGRAPHY ACROSS EVERY SECTION (HERO -> FOOTER)
   Every section moves smoothly in direct lockstep with scrolling
   ========================================================================== */

function bindSectionScrollAnimations() {
  sectionScrollCleanups.forEach((stop) => {
    if (typeof stop === 'function') stop();
  });
  sectionScrollCleanups = [];

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const isMobile = window.innerWidth <= 860;
  const track = (stopFn) => {
    if (typeof stopFn === 'function') sectionScrollCleanups.push(stopFn);
  };

  // 1. HERO (#top) — 3-layer cinematic scroll parallax (headline rises, portrait recedes/zooms, bottom bar lifts)
  const heroSec = document.getElementById('top');
  const heroTop = document.getElementById('heroTopScroll');
  const heroBottom = document.getElementById('heroBottomScroll');
  const portraitSharp = document.querySelector('.hero-portrait-sharp');
  const portraitBlur = document.querySelector('.hero-portrait-blur');

  if (heroSec) {
    if (heroTop) {
      track(
        scroll(
          animate(heroTop, { y: [0, isMobile ? -48 : -88], opacity: [1, 0.12] }, { ease: 'linear' }),
          { target: heroSec, offset: ['start start', 'end 22%'] }
        )
      );
    }
    if (heroBottom) {
      track(
        scroll(
          animate(heroBottom, { y: [0, isMobile ? -32 : -56], opacity: [1, 0.18] }, { ease: 'linear' }),
          { target: heroSec, offset: ['start start', 'end 18%'] }
        )
      );
    }
    if (portraitSharp) {
      track(
        scroll(
          animate(
            portraitSharp,
            { y: [0, isMobile ? 64 : 124], scale: [1, isMobile ? 1.06 : 1.09], opacity: [0.96, 0.28] },
            { ease: 'linear' }
          ),
          { target: heroSec, offset: ['start start', 'end start'] }
        )
      );
    }
    if (portraitBlur) {
      track(
        scroll(
          animate(portraitBlur, { y: [0, 56], scale: [1.14, 1.22] }, { ease: 'linear' }),
          { target: heroSec, offset: ['start start', 'end start'] }
        )
      );
    }
  }

  // 2. ABOUT (#about) — Smooth scroll-scrubbed entry
  const aboutSec = document.getElementById('about');
  const aboutBody = document.querySelector('.about-clean-body');
  if (aboutSec && aboutBody) {
    track(
      scroll(
        animate(aboutBody, { y: [isMobile ? 36 : 56, 0], opacity: [0.22, 1] }, { ease: 'linear' }),
        { target: aboutSec, offset: ['start 95%', 'start 42%'] }
      )
    );
  }

  // 3. SECTION HEADERS — Smooth scroll glide across Capabilities, Projects, Impact, Deep Dive
  document.querySelectorAll('.section-header-grid').forEach((hdr) => {
    track(
      scroll(
        animate(hdr, { y: [isMobile ? 28 : 44, 0], opacity: [0.25, 1] }, { ease: 'linear' }),
        { target: hdr, offset: ['start 95%', 'start 55%'] }
      )
    );
  });

  // 4. CAPABILITIES (#capabilities) — 4 cards fan smoothly into alignment while scrolling
  document.querySelectorAll('.capabilities-grid .service-card').forEach((card, i) => {
    const startY = isMobile ? 32 : 42 + i * 16;
    track(
      scroll(
        animate(card, { y: [startY, 0], scale: [0.96, 1], opacity: [0.22, 1] }, { ease: 'linear' }),
        { target: card, offset: ['start 96%', 'start 54%'] }
      )
    );
  });

  // 5. IMPACT & VELOCITY BENTO (#experience) — Left & right bento cards scrub cleanly into place
  document.querySelectorAll('.bento-grid .bento-card').forEach((card, i) => {
    const startX = isMobile ? 0 : i === 0 ? -24 : 24;
    track(
      scroll(
        animate(card, { y: [isMobile ? 36 : 52, 0], x: [startX, 0], scale: [0.96, 1], opacity: [0.22, 1] }, { ease: 'linear' }),
        { target: card, offset: ['start 96%', 'start 50%'] }
      )
    );
  });

  // 6. FAQ (#faq) — Sticky heading & accordion cards glide cleanly on scroll
  document.querySelectorAll('.faq-list .faq-item').forEach((item, i) => {
    track(
      scroll(
        animate(item, { y: [isMobile ? 24 : 34 + (i % 3) * 8, 0], opacity: [0.28, 1] }, { ease: 'linear' }),
        { target: item, offset: ['start 96%', 'start 62%'] }
      )
    );
  });

  // 7. DEEP DIVE (#deepdive) — Featured LUMINA spotlight + 3 stacked rows scrub cleanly on scroll
  const spotlight = document.querySelector('.spotlight-card');
  if (spotlight) {
    track(
      scroll(
        animate(spotlight, { y: [isMobile ? 36 : 54, 0], scale: [0.96, 1], opacity: [0.22, 1] }, { ease: 'linear' }),
        { target: spotlight, offset: ['start 96%', 'start 50%'] }
      )
    );
  }
  document.querySelectorAll('.deepdive-rows .deepdive-row').forEach((row, i) => {
    track(
      scroll(
        animate(row, { y: [isMobile ? 26 : 36 + i * 10, 0], opacity: [0.25, 1] }, { ease: 'linear' }),
        { target: row, offset: ['start 96%', 'start 60%'] }
      )
    );
  });

  // 8. CONTACT (#contact) & FOOTER WORDMARK — Smooth scroll-linked entrance
  const contactGrid = document.querySelector('.contact-grid');
  if (contactGrid) {
    track(
      scroll(
        animate(contactGrid, { y: [isMobile ? 32 : 48, 0], opacity: [0.25, 1] }, { ease: 'linear' }),
        { target: contactGrid, offset: ['start 95%', 'start 52%'] }
      )
    );
  }

  const footerWordmark = document.querySelector('.footer-giant-wordmark');
  const footerEl = document.querySelector('.site-footer');
  if (footerEl && footerWordmark) {
    track(
      scroll(
        animate(footerWordmark, { y: [isMobile ? 28 : 54, 0], opacity: [0.35, 1] }, { ease: 'linear' }),
        { target: footerEl, offset: ['start 92%', 'end end'] }
      )
    );
  }
}

/* ==========================================================================
   MOTION SCROLL-LINKED PROJECT CARDS (STRICTLY ONLY MOVE WHILE SCROLLING)
   Clean 2-point scroll scrub: enters smoothly, locks cleanly at 100% visibility
   ========================================================================== */

function bindProjectScrollAnimations() {
  projectScrollCleanups.forEach((stop) => {
    if (typeof stop === 'function') stop();
  });
  projectScrollCleanups = [];

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rows = document.querySelectorAll('#projectsZigzag .project-row');

  if (prefersReduced) {
    rows.forEach((row) => {
      const card = row.querySelector('.project-item');
      if (card) {
        card.style.opacity = '1';
        card.style.transform = 'none';
      }
    });
    return;
  }

  const isMobile = window.innerWidth <= 860;

  rows.forEach((row) => {
    const card = row.querySelector('.project-item');
    if (!card) return;

    const isRight = row.classList.contains('align-right');
    const startX = isMobile ? 0 : isRight ? 30 : -30;
    const startY = isMobile ? 38 : 60;

    // 2-point scroll scrub: moves ONLY while scrolling, locks completely crisp in reading zone
    const cancel = scroll(
      animate(
        card,
        {
          y: [startY, 0],
          x: [startX, 0],
          scale: [isMobile ? 0.96 : 0.94, 1],
          opacity: [0.22, 1]
        },
        { ease: 'linear' }
      ),
      {
        target: row,
        offset: ['start 96%', 'start 48%']
      }
    );

    projectScrollCleanups.push(cancel);
  });
}

/* ==========================================================================
   PROJECTS ZIG-ZAG RENDERER & CATEGORY FILTERS
   ========================================================================== */

function renderProjects(filterKey) {
  const container = document.getElementById('projectsZigzag');
  if (!container) return;

  const filtered = filterKey === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filter === filterKey);

  container.innerHTML = filtered
    .map((proj, idx) => {
      const alignClass = idx % 2 === 1 ? 'align-right' : '';
      const hasLive = Boolean(proj.liveUrl);
      const primaryUrl = hasLive ? proj.liveUrl : proj.githubUrl;
      const primaryLabel = hasLive ? 'LIVE ↗' : 'GITHUB ↗';
      const topStack = proj.stack.slice(0, 3).map((s) => `<span class="stage-pill">${s}</span>`).join('');

      return `
        <div class="project-row ${alignClass}">
          <article class="project-item" data-project-id="${proj.id}">
            <div class="project-index-label">
              <span>${proj.index}</span>
              <span class="project-index-badge">${proj.badge}</span>
            </div>
            <div class="project-stage chamfer-br" data-open-modal="${proj.id}" role="button" tabindex="0" aria-label="View ${proj.title} details">
              <div class="project-stage-inner">
                <img src="${proj.thumb}" alt="${proj.title} preview" class="project-thumb-img" loading="lazy">
              </div>
              <div class="project-stage-overlay">${topStack}</div>
            </div>
            <div class="project-footer-bar chamfer-br">
              <div>
                <h3 class="project-meta-title">${proj.title}</h3>
                <div class="project-meta-cat">${proj.categoryLabel}</div>
              </div>
              <div class="project-actions">
                <a href="${primaryUrl}" target="_blank" rel="noopener noreferrer" class="proj-btn-ext">${primaryLabel}</a>
                <button type="button" class="proj-btn-view" data-open-modal="${proj.id}">VIEW</button>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', () => openProjectModal(el.dataset.openModal));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(el.dataset.openModal);
      }
    });
  });

  bindProjectScrollAnimations();
  if (lenisInstance) {
    requestAnimationFrame(() => lenisInstance.resize());
  }
}

function initProjectFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderProjects(tab.dataset.filter);
    });
  });
}

/* ==========================================================================
   BUILD BREAKDOWN BENTO (TRACK TOGGLE + FOOTPRINT CHART / CERTIFICATIONS)
   ========================================================================== */

function initBentoInteractions() {
  const switchBtn = document.getElementById('trackSwitch');
  const metricEl = document.getElementById('bentoMetric');
  const subEl = document.getElementById('bentoSub');
  const titleEl = document.getElementById('bentoTitle');
  const descEl = document.getElementById('bentoDesc');
  const bodyEl = document.getElementById('bentoContentBody');

  const renderTrack = (mode) => {
    const data = BENTO_TRACKS[mode];
    if (!data) return;
    metricEl.textContent = data.metric;
    subEl.textContent = data.sub;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    if (data.roles) {
      bodyEl.innerHTML = `<div class="role-cards-stack">${data.roles
        .map(
          (r) => `
          <div class="role-card-item">
            <div class="role-card-head">
              <span class="role-card-title">${r.title}</span>
              <span class="role-card-period">${r.period}</span>
            </div>
            <div class="role-card-org">${r.org}</div>
            <p class="role-card-summary">${r.summary}</p>
          </div>`
        )
        .join('')}</div>`;
    } else if (data.bullets) {
      bodyEl.innerHTML = `<ul class="plus-list">${data.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
    }

    animate(bodyEl, { opacity: [0, 1], y: [10, 0] }, { duration: 0.35, ease: [0.22, 1, 0.36, 1] });
    if (lenisInstance) requestAnimationFrame(() => lenisInstance.resize());
  };

  renderTrack('experience');

  if (switchBtn) {
    switchBtn.addEventListener('click', () => {
      const checked = switchBtn.getAttribute('aria-checked') === 'true';
      const next = !checked;
      switchBtn.setAttribute('aria-checked', String(next));
      renderTrack(next ? 'education' : 'experience');
    });
  }

  const segBtns = document.querySelectorAll('.seg-btn');
  const chartView = document.getElementById('footprintChartView');
  const certsView = document.getElementById('certsBentoView');

  if (chartView) {
    const chartBox = document.getElementById('footprintChartBars');
    if (chartBox) {
      chartBox.innerHTML = FOOTPRINT_DATA.map(
        (d, idx) => `
        <div class="chart-col">
          <div class="chart-bars-pair">
            <div class="chart-bar bar-white" style="height:${d.core}%; transition-delay:${idx * 65}ms;" title="${d.label} Core Depth: ${d.core}%"></div>
            <div class="chart-bar bar-mint" style="height:${d.surface}%; transition-delay:${idx * 65 + 85}ms;" title="${d.label} Deployment/Pipeline: ${d.surface}%"></div>
          </div>
          <div class="chart-col-label">${d.label}</div>
        </div>`
      ).join('');

      inView(
        chartBox,
        () => {
          chartBox.classList.add('bars-visible');
        },
        { amount: 0.25 }
      );
    }
  }

  if (certsView) {
    certsView.innerHTML = CERTIFICATIONS.map(
      (c) => `
      <div class="cert-bento-row">
        <span class="cert-bento-name">${c.name}</span>
        <span class="cert-bento-issuer">${c.issuer}</span>
      </div>`
    ).join('');
  }

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      segBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.mode;
      if (mode === 'footprint') {
        chartView.style.display = 'block';
        certsView.style.display = 'none';
        const chartBox = document.getElementById('footprintChartBars');
        if (chartBox) {
          chartBox.classList.remove('bars-visible');
          requestAnimationFrame(() => requestAnimationFrame(() => chartBox.classList.add('bars-visible')));
        }
      } else {
        chartView.style.display = 'none';
        certsView.style.display = 'flex';
        animate(certsView, { opacity: [0, 1], y: [10, 0] }, { duration: 0.32, ease: [0.22, 1, 0.36, 1] });
      }
      if (lenisInstance) requestAnimationFrame(() => lenisInstance.resize());
    });
  });
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    const icon = item.querySelector('.faq-icon');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-panel').style.maxHeight = null;
        other.querySelector('.faq-icon').textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
        icon.textContent = '−';
      }
      if (lenisInstance) setTimeout(() => lenisInstance.resize(), 360);
    });
  });

  if (items[0]) {
    items[0].classList.add('open');
    const firstPanel = items[0].querySelector('.faq-panel');
    firstPanel.style.maxHeight = `${firstPanel.scrollHeight}px`;
    items[0].querySelector('.faq-icon').textContent = '−';
  }
}

/* ==========================================================================
   DEEP DIVE CLICKS
   ========================================================================== */

function initDeepDiveClicks() {
  document.querySelectorAll('[data-deepdive-id]').forEach((el) => {
    el.addEventListener('click', () => openProjectModal(el.dataset.deepdiveId));
  });
}

/* ==========================================================================
   PROJECT DETAIL MODAL
   ========================================================================== */

function openProjectModal(projectId) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  const backdrop = document.getElementById('projectModalBackdrop');
  if (!proj || !backdrop) return;

  document.getElementById('modalKicker').textContent = `${proj.index} · ${proj.categoryLabel}`;
  document.getElementById('modalTitle').textContent = proj.title;
  document.getElementById('modalVisualBox').innerHTML = `<img src="${proj.thumb}" alt="${proj.title} preview" class="project-thumb-img">`;
  document.getElementById('modalDesc').textContent = proj.summary;
  document.getElementById('modalHighlights').innerHTML = proj.highlights.map((h) => `<li>${h}</li>`).join('');
  document.getElementById('modalStack').innerHTML = proj.stack.map((s) => `<span class="mini-tag">${s}</span>`).join('');

  const actionsEl = document.getElementById('modalActions');
  if (proj.liveUrl) {
    actionsEl.innerHTML = `
      <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="cta-pair">
        <span class="cta-primary chamfer-btn-main">OPEN LIVE DEMO ↗</span>
        <span class="cta-plus chamfer-btn-plus">+</span>
      </a>
      <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="pill-link">VIEW GITHUB REPO ↗</a>
    `;
  } else {
    actionsEl.innerHTML = `
      <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="cta-pair">
        <span class="cta-primary chamfer-btn-main">VIEW ON GITHUB ↗</span>
        <span class="cta-plus chamfer-btn-plus">+</span>
      </a>
    `;
  }

  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (lenisInstance) lenisInstance.stop();
  const dialog = backdrop.querySelector('.project-dialog');
  if (dialog) {
    dialog.scrollTop = 0;
    animate(dialog, { opacity: [0, 1], y: [22, 0], scale: [0.97, 1] }, { duration: 0.34, ease: [0.22, 1, 0.36, 1] });
  }
}

function closeProjectModal() {
  const backdrop = document.getElementById('projectModalBackdrop');
  if (!backdrop || !backdrop.classList.contains('open')) return;
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
  if (lenisInstance) lenisInstance.start();
}

function initModalEvents() {
  const backdrop = document.getElementById('projectModalBackdrop');
  const closeBtn = document.getElementById('projectModalClose');
  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeProjectModal();
    });
  }
}

/* ==========================================================================
   COMMAND PALETTE (⌘K / CTRL+K)
   ========================================================================== */

let cmdSelectedIndex = 0;
let cmdFilteredList = [...PROJECTS];

function initCommandPalette() {
  const trigger = document.getElementById('cmdTrigger');
  const backdrop = document.getElementById('cmdBackdrop');
  const input = document.getElementById('cmdInput');

  const openCmd = () => {
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();
    input.value = '';
    cmdSelectedIndex = 0;
    renderCmdResults('');
    const dialog = backdrop.querySelector('.cmd-dialog');
    if (dialog) {
      animate(dialog, { opacity: [0, 1], y: [18, 0], scale: [0.97, 1] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
    }
    setTimeout(() => input.focus(), 60);
  };

  const closeCmd = () => {
    if (!backdrop.classList.contains('open')) return;
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
  };

  if (trigger) trigger.addEventListener('click', openCmd);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeCmd();
    });
  }

  if (input) {
    input.addEventListener('input', (e) => {
      cmdSelectedIndex = 0;
      renderCmdResults(e.target.value);
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) closeCmd();
      else openCmd();
      return;
    }

    if (e.key === 'Escape') {
      closeCmd();
      closeProjectModal();
      return;
    }

    if (backdrop.classList.contains('open')) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdSelectedIndex = (cmdSelectedIndex + 1) % Math.max(cmdFilteredList.length, 1);
        highlightCmdRow();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdSelectedIndex = (cmdSelectedIndex - 1 + cmdFilteredList.length) % Math.max(cmdFilteredList.length, 1);
        highlightCmdRow();
      } else if (e.key === 'Enter' && cmdFilteredList[cmdSelectedIndex]) {
        e.preventDefault();
        const chosen = cmdFilteredList[cmdSelectedIndex];
        closeCmd();
        openProjectModal(chosen.id);
      }
    }
  });
}

function renderCmdResults(query) {
  const resultsEl = document.getElementById('cmdResults');
  if (!resultsEl) return;

  const q = query.trim().toLowerCase();
  cmdFilteredList = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  if (!cmdFilteredList.length) {
    resultsEl.innerHTML = `<div style="padding:20px; text-align:center; font-family:var(--font-mono); font-size:12px; color:var(--text-dim);">NO MATCHING PROJECTS</div>`;
    return;
  }

  resultsEl.innerHTML = cmdFilteredList
    .map(
      (p, i) => `
      <button type="button" class="cmd-row ${i === cmdSelectedIndex ? 'selected' : ''}" data-cmd-id="${p.id}">
        <div class="cmd-row-left">
          <span class="cmd-row-idx">${p.index}</span>
          <span class="cmd-row-title">${p.title}</span>
        </div>
        <span class="cmd-row-cat">${p.liveUrl ? 'LIVE ↗' : 'GITHUB ↗'}</span>
      </button>`
    )
    .join('');

  resultsEl.querySelectorAll('.cmd-row').forEach((row) => {
    row.addEventListener('click', () => {
      document.getElementById('cmdBackdrop').classList.remove('open');
      document.body.style.overflow = '';
      openProjectModal(row.dataset.cmdId);
    });
  });
}

function highlightCmdRow() {
  const rows = document.querySelectorAll('#cmdResults .cmd-row');
  rows.forEach((r, i) => r.classList.toggle('selected', i === cmdSelectedIndex));
}

/* ==========================================================================
   CONTACT FORM & COPY EMAIL TOAST
   ========================================================================== */

function initContactForm() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('sakhalil055@gmail.com');
      showToast('EMAIL COPIED TO CLIPBOARD');
    });
  }

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const brief = document.getElementById('contactBrief').value.trim();

      const subject = `Portfolio Inquiry from ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\n\nProject / Role Brief:\n${brief}`;
      window.location.href = `mailto:sakhalil055@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast('OPENING EMAIL CLIENT...');
      form.reset();
    });
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ==========================================================================
   LIVE ISLAMABAD PKT CLOCK (FOOTER MINT CARD)
   ========================================================================== */

function initLiveClock() {
  const clockEl = document.getElementById('islamabadClock');
  if (!clockEl) return;

  const update = () => {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(now);
    clockEl.textContent = `${formatted} PKT`;
  };

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   INTERACTIVE CURSOR SPOTLIGHT GLOW (DESKTOP FINE POINTER ONLY)
   ========================================================================== */

function initCursorGlow() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);

  let targetX = -500;
  let targetY = -500;
  let currX = -500;
  let currY = -500;

  window.addEventListener(
    'mousemove',
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.classList.add('active');
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => glow.classList.remove('active'));

  const tick = () => {
    currX += (targetX - currX) * 0.1;
    currY += (targetY - currY) * 0.1;
    glow.style.transform = `translate3d(${currX - 260}px, ${currY - 260}px, 0)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
