/**
 * ============================================================================
 * ALI NOROUZI — ACADEMIC PORTFOLIO DATA (Single Source of Truth · v6)
 * ============================================================================
 * راهنمای سریع ویرایش:
 * 1. عکس پروفایل دایره‌ای: عکس خود (مثلاً profile.jpg) را در پوشه assets/ قرار داده
 *    و مقدار profilePhoto را به "assets/profile.jpg" تغییر دهید. قاب به شکل خودکار
 *    عکس را دایره‌ای و مرتب برش می‌زند.
 * 2. متن معرفی (LinkedIn About): متن بخش About لینکدین خود را در فیلد bio جایگزین کنید.
 * 3. لینک دانلود رزومه PDF: فایل PDF را در پوشه assets/ قرار داده و مقدار cvFile را
 *    به "assets/CV-Ali-Norouzi.pdf" تغییر دهید.
 * 4. آیکون‌های شبکه‌های علمی زیر عکس: هر زمان لینک googleScholar، orcid یا github را
 *    وارد کنید، آیکون دایره‌ای آن به‌صورت خودکار زیر عکس ظاهر می‌شود.
 * 5. اضافه کردن مقاله جدید: یک بلوک جدید به ابتدای آرایه publications اضافه کنید.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Ali Norouzi",
    initials: "AN",
    tagline: "M.Sc. in Construction Engineering & Management",
    affiliation: "Bu-Ali Sina University",
    location: "Iran",
    availability: "Open to Ph.D. Opportunities & Research Collaborations",
    // متن بخش About لینکدین خود را می‌توانید دقیقاً در این فیلد جایگزین کنید:
    bio: "Construction Management researcher and technical office engineer focused on Generative AI in construction scheduling, multi-skilled resource optimization under uncertainty, and data-driven decision making for sustainable infrastructure.",
    email: "A.nowrouzi1998@gmail.com",
    linkedin: "https://www.linkedin.com/in/alinowrouzi",
    linkedinHandle: "in/alinowrouzi",
    googleScholar: "", // لینک Google Scholar خود را در آینده اینجا قرار دهید
    orcid: "",         // لینک ORCID خود را در آینده اینجا قرار دهید
    github: "",        // لینک GitHub خود را در آینده اینجا قرار دهید
    profilePhoto: "assets/avatar-placeholder.svg", // جایگزین کنید با: "assets/profile.jpg"
    cvFile: "",        // جایگزین کنید با: "assets/CV-Ali-Norouzi.pdf"
    lastUpdated: "October 2026"
  },

  metrics: [
    { value: 3.8, decimals: 1, suffix: "/4.0", label: "M.Sc. GPA", sublabel: "17.54 / 20 · Ranked 3rd" },
    { value: 4.0, decimals: 1, suffix: "/4.0", label: "Thesis Grade", sublabel: "19.75 / 20 · Distinction" },
    { value: 4, decimals: 0, suffix: "", label: "Publications", sublabel: "1 Journal Review · 3 Conf. Papers" }
  ],

  researchInterests: [
    {
      title: "Generative AI in Construction Scheduling & Management",
      icon: "sparkles"
    },
    {
      title: "Data-Driven Decision Making for Sustainable Construction",
      icon: "leaf"
    },
    {
      title: "AI Solutions & Techniques in Construction Management",
      icon: "cpu"
    },
    {
      title: "Multi-Skilled Workforces Scheduling under Uncertainty",
      icon: "layers"
    }
  ],

  education: [
    {
      degree: "M.Sc. in Civil Engineering — Construction Management",
      institution: "Bu-Ali Sina University",
      location: "Hamadan, Iran",
      period: "2020 – 2023",
      gpa: "3.8 / 4.0 (17.54 / 20)",
      highlightBadge: "Ranked 3rd in Cohort",
      thesis: {
        title: "A Scheduling Model for Linear Projects with Multi-Skilled Resources and Uncertain Activities Time",
        grade: "GPA 4.0 / 4.0 (19.75 / 20)"
      },
      courses: [
        "Operational Research",
        "Project Management",
        "Contract Management",
        "Construction Methods",
        "Information Management Systems"
      ]
    },
    {
      degree: "B.Sc. in Civil Engineering",
      institution: "Birjand University",
      location: "Birjand, Iran",
      period: "2016 – 2022",
      gpa: "3.5 / 4.0 (16.77 / 20)",
      highlightBadge: "Ranked 8th of 84",
      thesis: null,
      courses: [
        "Construction Materials",
        "Statistics & Probability",
        "Architecture & Urban Design",
        "Soil Mechanics",
        "Numerical Computations",
        "Fundamentals of GIS",
        "Engineering Economics",
        "Earthquake Engineering",
        "Dam Engineering",
        "Steel Structures"
      ]
    }
  ],

  /*
   * مرتب‌شده به ترتیب سال (جدیدترین در بالا)
   * فیلدهای لینک اختیاری: link | fullTextLink | doi
   */
  publications: [
    {
      year: "2026",
      dateLabel: "2026",
      title: "Challenges and Solutions of Artificial Intelligence in Construction Management: A Systematic Evidence-Maturity Review (2020–2026)",
      authors: "Ali Norouzi et al.",
      venue: "Journal Manuscript (Systematic Review)",
      status: "Under Submission",
      type: "Journal Review",
      link: "",         // پس از انتشار، لینک مقاله را اینجا قرار دهید
      fullTextLink: "", // لینک PDF یا Preprint (اختیاری)
      doi: "",          // لینک مستقیم DOI (اختیاری)
      apa: "Norouzi, A. (2026). Challenges and Solutions of Artificial Intelligence in Construction Management: A Systematic Evidence-Maturity Review (2020–2026). Manuscript under submission.",
      bibtex: "@article{norouzi2026ai_review,\n  title={Challenges and Solutions of Artificial Intelligence in Construction Management: A Systematic Evidence-Maturity Review (2020--2026)},\n  author={Norouzi, Ali},\n  year={2026},\n  note={Under submission}\n}"
    },
    {
      year: "2019",
      dateLabel: "May 2019",
      title: "Role of Balade Ferdows Aqueduct on Bagh-Shahr Eslamiye's Architecture & Urban Planning",
      authors: "Norouzi, A., Akbari, M., & Eftekhari, M.",
      venue: "National Symposium on Balade Ferdows Aqueduct, Birjand University, Ferdows, Iran",
      status: "Published & Presented",
      type: "Symposium",
      link: "https://civilica.com/doc/1015412/",
      fullTextLink: "https://drive.google.com/file/d/1MXD00AN5UjX1z8Yt1Ebm0556P3R3FGgu/view?usp=share_link",
      doi: "",
      apa: "Norouzi, A., Akbari, M., & Eftekhari, M. (2019, May). Role of Balade Ferdows aqueduct on Bagh-Shahr Eslamiye's Architecture & Urban Planning. National Symposium on Balade Ferdows Aqueduct, Birjand University, Ferdows, Iran.",
      bibtex: "@inproceedings{norouzi2019balade_arch,\n  title={Role of Balade Ferdows aqueduct on Bagh-Shahr Eslamiye's Architecture \\& Urban Planning},\n  author={Norouzi, Ali and Akbari, Mohammad and Eftekhari, M},\n  booktitle={National Symposium on Balade Ferdows Aqueduct},\n  month={May},\n  year={2019},\n  organization={Birjand University},\n  url={https://civilica.com/doc/1015412/}\n}"
    },
    {
      year: "2019",
      dateLabel: "May 2019",
      title: "Hydro-Geological & Geological Analysis of the Underground Structures of Ferdows Field with Emphasis on the Balade Aqueduct Limits",
      authors: "Nowrouzi, Gh., & Norouzi, A.",
      venue: "National Symposium on Balade Ferdows Aqueduct, Birjand University, Ferdows, Iran",
      status: "Published & Presented",
      type: "Symposium",
      link: "https://civilica.com/doc/1015419/",
      fullTextLink: "https://drive.google.com/file/d/1SSfoFlE02PFLrQKiAy_FdigyBy2_z_S8/view?usp=sharing",
      doi: "",
      apa: "Nowrouzi, Gh., & Norouzi, A. (2019, May). Hydro-Geological & Geological Analysis of the Underground Structures of Ferdows field with Emphasis on the Balade aqueduct Limits. Birjand University, Ferdows, Iran.",
      bibtex: "@inproceedings{nowrouzi2019hydrogeological,\n  title={Hydro-Geological \\& Geological Analysis of the Underground Structures of Ferdows field with Emphasis on the Balade aqueduct Limits},\n  author={Nowrouzi, Gh and Norouzi, Ali},\n  month={May},\n  year={2019},\n  organization={Birjand University},\n  url={https://civilica.com/doc/1015419/}\n}"
    },
    {
      year: "2019",
      dateLabel: "2019",
      title: "Detailed Analysis of Water in the Wells of Pardis Showkat Abad of Birjand University",
      authors: "Zia, H., & Norouzi, A.",
      venue: "First National Conference on Modeling & New Technology in Water Management, Birjand University, Birjand, Iran",
      status: "Published & Presented",
      type: "Conference",
      link: "https://civilica.com/doc/1008115/",
      fullTextLink: "https://drive.google.com/file/d/13QbpRMUxrvkX7q2qHyiL99LDP4aOQs8X/view?usp=share_link",
      doi: "",
      apa: "Zia, H., & Norouzi, A. (2019). Detailed analysis of water in the wells of Pardis Showkat Abad of Birjand University. First National Conference on Modeling & New Technology in Water Management, Birjand University, Birjand, Iran.",
      bibtex: "@inproceedings{zia2019detailed,\n  title={Detailed analysis of water in the wells of Pardis Showkat Abad of Birjand University},\n  author={Zia, H and Norouzi, Ali},\n  booktitle={First National Conference on Modeling \\& New Technology in Water Management},\n  year={2019},\n  organization={Birjand University},\n  url={https://civilica.com/doc/1008115/}\n}"
    }
  ],

  experience: [
    {
      role: "Technical Office Engineer",
      organization: "\"Rafie Sazan Keyhan\" Consultant and Engineering Company",
      period: "Mar 2026 – Present",
      category: "Technical Office & Control",
      current: true,
      details: "Technical documentation, progress payments, quantity takeoff, and engineering coordination.",
      link: "",
      linkLabel: ""
    },
    {
      role: "Technical Office Engineer",
      organization: "Organization for Development, Renovation & Equipping Schools of Iran",
      period: "Jan 2024 – Nov 2025",
      category: "Technical Office & Control",
      details: "Technical office workflows, submittals, and cost/schedule reviews for school infrastructure.",
      link: "",
      linkLabel: ""
    },
    {
      role: "Technical Office Engineer & Project Controller",
      organization: "264 Residential Houses Project",
      period: "Jun – Dec 2023",
      category: "Technical Office & Control",
      details: "Scheduling, progress tracking, technical submittals, and cost control for 264 units.",
      link: "https://www.linkedin.com/in/alinowrouzi/overlay/experience/2201608285/multiple-media-viewer/?profileId=ACoAACHnCXkBJygH1Zqd0cQWlJ17yn8Q5i-o4Ww&treasuryMediaId=1708265724907",
      linkLabel: "Media"
    },
    {
      role: "Project Controller",
      organization: "Second Phase of the Study of Iran Transportation Network Design",
      period: "2022 – 2023",
      category: "Technical Office & Control",
      tag: "Advisor: Dr. Mohsen Babaei",
      tagUrl: "https://basu.ac.ir/en/~m.babaei",
      details: "Schedule control and research-driven project monitoring.",
      link: "",
      linkLabel: ""
    },
    {
      role: "Construction Site Manager",
      organization: "6-Floor Concrete Building",
      period: "Jan – Apr 2022",
      category: "Field & BIM",
      details: "Daily site supervision, crew coordination, structural concrete execution, and QA/QC.",
      link: "https://www.linkedin.com/in/alinowrouzi/overlay/1635475728649/single-media-viewer/?profileId=ACoAACHnCXkBJygH1Zqd0cQWlJ17yn8Q5i-o4Ww",
      linkLabel: "Media"
    },
    {
      role: "PMIS Initiator & BI Developer",
      organization: "Project Management Information System (MS Power BI)",
      period: "2021",
      category: "Technical Office & Control",
      details: "Initiated PMIS and built interactive online project controlling dashboards.",
      link: "https://www.linkedin.com/posts/alinowrouzi_powerbi-powerbi-projectmanagement-activity-6835533093701488640-hcmw?utm_source=share&utm_medium=member_desktop",
      linkLabel: "Showcase"
    },
    {
      role: "Project Controller & PMO Manager Assistant",
      organization: "Private Construction Company",
      period: "2020 – 2021",
      category: "Technical Office & Control",
      details: "PMO governance, baseline scheduling, and executive progress reporting.",
      link: "",
      linkLabel: ""
    },
    {
      role: "BIM Manager Intern",
      organization: "\"Yass\" Business Tower & Mashhad Mall",
      period: "Aug – Sep 2019",
      category: "Field & BIM",
      tag: "Internship",
      details: "BIM coordination, model review, and clash detection on major commercial projects.",
      link: "https://www.linkedin.com/in/alinowrouzi/details/experience/1567111917884/single-media-viewer/?profileId=ACoAACHnCXkBJygH1Zqd0cQWlJ17yn8Q5i-o4Ww",
      linkLabel: "Media"
    },
    {
      role: "Executive Committee Member",
      organization: "National Symposium of \"Balade\" Aqueduct",
      period: "May 2019",
      category: "Academic & Leadership",
      details: "Academic operations, program logistics, and stakeholder coordination.",
      link: "",
      linkLabel: ""
    },
    {
      role: "Executive Manager",
      organization: "First National Conference on Modeling & New Technologies in Water Management",
      period: "Nov 2018",
      category: "Academic & Leadership",
      tag: "Birjand University",
      details: "Directed conference execution, committee workflows, and technical sessions.",
      link: "",
      linkLabel: ""
    }
  ],

  skills: {
    programming: [
      { name: "Python", level: "Optimization & Data" },
      { name: "GAMS", level: "Math Modeling" }
    ],
    software: [
      { name: "MS Power BI", level: "Skilled" },
      { name: "MS Project (MSP)", level: "Skilled" },
      { name: "AutoCAD", level: "Skilled" },
      { name: "MS Office", level: "Skilled" },
      { name: "Primavera P6", level: "Familiar" },
      { name: "Revit Architecture", level: "Familiar" },
      { name: "Artificial Intelligence", level: "Applied" },
      { name: "Cost Estimating & Takeoff", level: "Applied" },
      { name: "Adobe Photoshop", level: "Proficient" }
    ],
    domain: [
      "Project Planning & Scheduling",
      "Interactive BI Reports (MS Power BI)",
      "Construction Site Management",
      "Operations Research & Scheduling"
    ],
    personal: [
      "Team Working",
      "Problem Solving",
      "Emotional Intelligence"
    ],
    languages: [
      { name: "Persian", level: "Native", percent: 100 },
      { name: "English", level: "Professional Working Proficiency", percent: 88 }
    ]
  },

  honors: [
    {
      year: "2025 – Present",
      title: "3rd Level Professional Engineering License",
      organization: "Iran's Construction Engineering Organization (IRCEO)",
      badge: "Licensed"
    },
    {
      year: "2023",
      title: "Ranked 3rd among M.Sc. Construction Management Students",
      organization: "Bu-Ali Sina University",
      badge: "Top 3"
    },
    {
      year: "2021",
      title: "2nd Place — First National Iranian eCollaboration Competition (NIeCCO)",
      organization: "National Competition",
      badge: "2nd Place"
    },
    {
      year: "2020",
      title: "Ranked 8th of Civil Engineering College (Among 84 Students)",
      organization: "Birjand University",
      badge: "Top 10%"
    },
    {
      year: "2018",
      title: "Ranked 1st among All University Scientific Associations",
      organization: "Birjand University",
      badge: "1st Rank"
    }
  ],

  teaching: [
    {
      title: "Thesis Writing Skills",
      audience: "M.Sc. Students",
      description: "Academic writing structure, scientific methodology, and graduate thesis workflow."
    },
    {
      title: "Mendeley Reference Manager",
      audience: "M.Sc. Students",
      description: "Automated bibliography management, citation styles, and literature organization."
    },
    {
      title: "Microsoft Project (MSP)",
      audience: "B.Sc. Students",
      description: "Practical project scheduling, critical path modeling, and progress tracking."
    }
  ],

  certIssuers: {
    ACEMI: {
      name: "ACEMI — Alavipour Construction Engineering & Management Institute",
      url: "https://www.linkedin.com/company/iranacemi/"
    },
    Coursera: {
      name: "Coursera",
      url: "https://www.coursera.org/"
    },
    FAD: {
      name: "FAD Company (Faratar Az Danesh)",
      url: "https://www.linkedin.com/company/faratar-az-danesh/"
    }
  },

  certifications: [
    // ACEMI (12 verified certificates)
    { title: "Integrating IQ, EQ, and VQ to Improve Project Management Skills", issuer: "ACEMI", date: "Aug 2026", url: "https://drive.google.com/file/d/1Cv5EbUqulz92QRDbnLEvNzeLGhEIzDd_/view?usp=sharing" },
    { title: "Preparation of Progress Payments & Escalation Calculation for Building Projects", issuer: "ACEMI", date: "Nov 2025", url: "https://drive.google.com/file/d/1tcbZTXW-oz33j35X_LfdnTQX1o28Lu3-/view?usp=sharing" },
    { title: "Building Construction Cost Estimating", issuer: "ACEMI", date: "Sep 2025", url: "https://drive.google.com/file/d/10KuJ05DiXxHviWh5KNKURMaPELqDE_22/view?usp=sharing" },
    { title: "Schedule Delay Analysis Using Microsoft Project (MSP)", issuer: "ACEMI", date: "Jul 2025", url: "https://drive.google.com/file/d/1CCjT6PCn8M_cFksVch4WR0m70Xa1m2W2/view?usp=sharing" },
    { title: "Project Delay Analysis", issuer: "ACEMI", date: "Oct 2024", url: "https://drive.google.com/file/d/1htFcnjGvs2AR0jWjQ4N49epCs4Emkkuv/view?usp=sharing" },
    { title: "Advanced Microsoft Project (MSP)", issuer: "ACEMI", date: "Oct 2024", url: "https://drive.google.com/file/d/1l6nJe1SFZ0R4JCDseIwimU63Kf3lNqP1/view?usp=sharing" },
    { title: "Developing the Project Control Plan", issuer: "ACEMI", date: "Jul 2024", url: "https://drive.google.com/file/d/1Fb1Gao7AG28-LEFBFvLKlfu2WNXit6_D/view?usp=sharing" },
    { title: "Project Planning and Scheduling using Primavera P6", issuer: "ACEMI", date: "Apr 2024", url: "https://drive.google.com/file/d/1NUkDgGRQX-J6Vk47CCPDQuSaCJ6EpdDx/view?usp=sharing" },
    { title: "Construction Project Management", issuer: "ACEMI", date: "May 2023", url: "https://drive.google.com/file/d/1zsIP3TOhK1euOuojZycsSFmnuvFfaNMM/view?usp=sharing" },
    { title: "Project Planning and Scheduling", issuer: "ACEMI", date: "Apr 2023", url: "https://drive.google.com/file/d/1DVNt5eNRWOkFFZ0w2Eh7vrzRjKaLCMMl/view?usp=sharing" },
    { title: "Project Planning and Scheduling Using Microsoft Project", issuer: "ACEMI", date: "Jun 2021", url: "https://drive.google.com/file/d/1RepxYvzdHO7nCTf6HQZOBtMJsAB1l6iv/view?usp=sharing" },
    { title: "Establishing and Managing the Project Management Office (PMO)", issuer: "ACEMI", date: "Feb 2021", url: "https://drive.google.com/file/d/1vF_AcRf1h5-YrsdIU1Pl_z-deU2trwZ5/view?usp=sharing" },

    // Coursera (7 verified certificates)
    { title: "Construction Scheduling", issuer: "Coursera", date: "Aug 2022", url: "https://www.coursera.org/account/accomplishments/certificate/KBPMN4AU9TMP" },
    { title: "Using Python to Access Web Data", issuer: "Coursera", date: "Jul 2022", url: "https://www.coursera.org/account/accomplishments/certificate/XXZ86RB4LQ2C" },
    { title: "Project Scheduling: Estimate Activity Durations", issuer: "Coursera", date: "Jun 2022", url: "https://www.coursera.org/account/accomplishments/certificate/ENG7EFE8DSR3" },
    { title: "Construction Project Management", issuer: "Coursera", date: "Jun 2022", url: "https://www.coursera.org/account/accomplishments/certificate/DFP2WLWGS68T" },
    { title: "Operations Research (2): Optimization Algorithms", issuer: "Coursera", date: "Jun 2022", url: "https://www.coursera.org/account/accomplishments/certificate/69NRVMB7TXS3" },
    { title: "Python Data Structures", issuer: "Coursera", date: "Jun 2022", url: "https://www.coursera.org/account/accomplishments/certificate/YQZFJ42EWPCH" },
    { title: "Programming for Everybody (Getting Started with Python)", issuer: "Coursera", date: "Sep 2021", url: "https://www.coursera.org/account/accomplishments/certificate/8P4FEVLGYHLK" },

    // FAD Company (1 verified certificate)
    { title: "Analyzing and Visualizing Data with Microsoft Power BI", issuer: "FAD", date: "Feb 2021", url: "https://drive.google.com/file/d/1s_MwtKj_qxqyVGZxa90PeKDceEg5KvHk/view?usp=sharing" }
  ],

  references: [
    {
      name: "Prof. Mohsen Babaei, PhD",
      role: "Assistant Professor, Dept. of Civil Engineering",
      institution: "Bu-Ali Sina University",
      email: "m.babaei@basu.ac.ir",
      links: [
        { label: "Website", url: "https://basu.ac.ir/en/~m.babaei" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=4aSyNQMAAAAJ&view_op=list_works&sortby=pubdate" }
      ]
    },
    {
      name: "Prof. Abolfazl Akbarpur, PhD",
      role: "Assistant Professor, Civil Engineering (Water Resources)",
      institution: "University of Birjand",
      email: "akbarpour@birjand.ac.ir",
      links: [
        { label: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=56990449300" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=q_Uh5UkAAAAJ&view_op=list_works&sortby=pubdate" }
      ]
    },
    {
      name: "Prof. Mohammad Akbari, PhD",
      role: "Assistant Professor, Civil Engineering (Surveying)",
      institution: "University of Birjand",
      email: "moakbari@birjand.ac.ir",
      links: [
        { label: "Website", url: "https://cv.birjand.ac.ir/moakbari/en" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=ErRRKhAAAAAJ&view_op=list_works&sortby=pubdate" }
      ]
    }
  ]
};
