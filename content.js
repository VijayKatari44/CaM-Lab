/* =====================================================================
   WEBSITE CONTENT  —  edit this file to update the website.
   ---------------------------------------------------------------------
   Simple rules:
     • Only change the text inside the quotes "like this".
     • Every item in a list ends with a comma.
     • To add an item, copy an existing one and change its text.
     • To hide a section, make its list empty:   news: [],
     • After saving, refresh the page in the browser to see the change.
   Publications are in a separate file: publications.js
   ===================================================================== */

const SITE = {

  /* ---------- 1. BASIC INFORMATION ---------- */
  name:       "Basudev Biswal",
  position:   "Professor",
  area:       "Water Resources Engineering",   // small line above the name
  department: "Department of Civil Engineering",
  institute:  "Indian Institute of Technology Bombay",
  labName:    "Conceptualization and Modelling (CAM) Group",
  labLink:    "https://sites.google.com/site/basudev02/home",   // opens when the group name or CAM logo is clicked
  photo:      "images/basudev_profile.jpg",
  logo:       "images/iitb_logo.png",   // shown in the header
  labLogo:    "images/cam_logo.png",    // shown on the Group page

  // How many recent papers to show on the home page (0 = hide that section)
  homePublications: 5,

  office:  "Room 218, Department of Civil Engineering, IIT Bombay, Powai, Mumbai 400076",
  mapLink: "https://maps.app.goo.gl/Eck5MJnUUZSu3GkdA",
  // This email is NOT shown on the website. Messages sent through the
  // Contact page form are delivered to it (via the free FormSubmit service).
  email:   "basudev@civil.iitb.ac.in",
  // Optional: after the first message, FormSubmit sends a confirmation email
  // with a random code. Paste that code here to hide the email from the page code.
  contactFormKey: "",
  phone:   "+91 22 2576 7318",

  links: [
    { label: "Google Scholar", url: "https://scholar.google.co.in/citations?user=1dr5rXcAAAAJ&hl=en" },
    { label: "ResearchGate",   url: "https://www.researchgate.net/profile/Basudev-Biswal-2" },
    { label: "LinkedIn",       url: "https://www.linkedin.com/in/basudev-biswal-53677560/" },
  ],

  /* ---------- FOOTER (bottom of every page) ---------- */
  // Change the date whenever you update the website.
  lastUpdated: "8 December 2026",
  developer:   { name: "Katari Vijay", link: "https://github.com/VijayKatari44" },   // link can be ""

  /* ---------- 2. HOME PAGE ---------- */
  // Each "..." is one paragraph.
  bio: [
    "Basudev Biswal is a Professor of Water Resources Engineering in the Department of Civil Engineering at IIT Bombay. He holds a PhD in Hydrology from the University of Padova, Italy, and previously served as a faculty member at IIT Hyderabad and a post-doctoral fellow at the Indian Institute of Science (IISc). His research focuses on the mathematical modelling of hydrological and ecological systems, with an emphasis on recession curves, river network morphology, and the self-organization of natural landscapes.",
    "He leads the Conceptualization and Modelling (CAM) Group at IIT Bombay, which works to bridge complex hydrological theory and practical, sustainable environmental solutions. Through his writing and mentorship, he emphasizes deep process understanding over superficial data metrics, and is an advocate for academic reform and student welfare.",
  ],

  interests: [
    "River flow modelling",
    "Prediction in ungauged basins",
    "Hydro-geomorphology",
    "Eco-hydrology",
    "Hydro-climatology",
    "Scale and scaling in hydrology",
    "Remote sensing in hydrology",
  ],

  // News items appear on the home page (newest first). Empty = hidden.
  // Example:  { date: "Dec 2026", text: "Paper accepted in Water Resources Research." },
  news: [
  ],

  /* ---------- 3. CV DETAILS (home page) ---------- */
  education: [
    { degree: "Ph.D., Civil Engineering / Hydrology", place: "University of Padova, Italy", years: "2008 – 2011" },
    { degree: "M.Tech., Water Resources and Environmental Engineering", place: "IIT Guwahati", years: "2005 – 2007" },
    { degree: "B.E., Civil Engineering", place: "IGIT Sarang, Odisha", years: "2001 – 2005" },
  ],

  appointments: [
    { position: "Professor",                 place: "IIT Bombay",                    years: "2025 – present" },
    { position: "Associate Professor",       place: "IIT Bombay",                    years: "2019 – 2025" },
    { position: "Assistant Professor",       place: "IIT Bombay",                    years: "2017 – 2019" },
    { position: "Assistant Professor",       place: "IIT Hyderabad",                 years: "2013 – 2017" },
    { position: "Research Associate",        place: "Indian Institute of Science, Bangalore", years: "2011 – 2013" },
    { position: "Assistant Professor",       place: "KIIT University, Bhubaneswar",  years: "2011" },
    { position: "Post-doctoral Researcher",  place: "University of Padova, Italy",   years: "2011" },
    { position: "Project Engineer",          place: "IIT Guwahati",                  years: "2007" },
  ],

  fellowships: [
    "Post-doctoral Fellowship, Indian Institute of Science",
    "CARIPARO Fellowship, Cassa di Risparmio di Padova e Rovigo Foundation (Ph.D.)",
    "GATE Fellowship, MHRD, Government of India (M.Tech.)",
  ],

  /* ---------- 4. RESEARCH PAGE ---------- */
  researchIntro: "The CAM Group studies hydrological systems through physical reasoning and computational modelling. We aim for models that are simple, grounded in process understanding, and useful for water resources management.",

  researchThemes: [
    { title: "Recession flow and river basin hydrology",
      text:  "Geomorphological interpretation of recession curves, drainable storage, and how river network structure controls streamflow." },
    { title: "Hydrological modelling and prediction",
      text:  "Parsimonious and dynamic (Budyko-type) models, prediction in ungauged basins, and physics-guided machine learning for streamflow and rainfall." },
    { title: "Floods and inundation",
      text:  "Conceptual flood routing and large-scale inundation modelling, including flat floodplains, deltas, and remote-sensing-based flood mapping." },
    { title: "Landscape evolution and river networks",
      text:  "Mathematical modelling of geomorphic processes, channel network organization, and sediment transport." },
    { title: "Water distribution networks",
      text:  "River-inspired design and nature-inspired optimization of urban water distribution and drainage systems." },
  ],

  // Sponsored projects. Empty = hidden.
  // Example:  { title: "Project name", agency: "DST-SERB", years: "2024 – 2027", role: "PI" },
  projects: [
  ],

  /* ---------- 5. GROUP PAGE ---------- */
  // "group" must be one of the names in groupOrder below.
  // photo, email, link, since, topic, bio are all optional — use "" to leave empty.
  groupOrder: ["Postdoctoral Fellows", "Ph.D. Scholars", "M.Tech. Students", "Project Staff", "Interns"],

  people: [
    { name: "Dr. Ravi Raj", group: "Postdoctoral Fellows", photo: "images/raviraj.jpg",
      since: "2025", email: "ravi.raj@iitb.ac.in", link: "https://sites.google.com/view/drraviraj/",
      topic: "Soil erosion and sediment modelling, carbon sequestration, geospatial data science",
      bio: "Ph.D. in Water Resources Engineering from IIT Delhi on national-scale soil erosion and sediment yield. Previously worked with the USDA (Arizona, USA) on carbon sink potential of cover crops, and at RMSI on GLOF risk modelling. Developed the Indian Soil Loss Maps (ISLM) web platform." },

    { name: "Dr. Gaurav Tripathi", group: "Postdoctoral Fellows", photo: "images/gaurav.jpg",
      since: "2024", email: "gauravtripathi@ieee.org", link: "https://scholar.google.co.in/citations?user=GgczmqgAAAAJ&hl=en",
      topic: "Flood inundation modelling, hydro-geoinformatics, Geo-AI",
      bio: "Over eight years of research experience in flood inundation modelling, water resources management, and climate change impact assessment. Contributes to the development of LS-HMS, a stand-alone large-scale hydrological modelling system for streamflow and flood inundation prediction." },

    { name: "Subhashis Chowdhury", group: "Ph.D. Scholars", photo: "images/subhashis.jpg",
      since: "2022", email: "subha0chowdhury@gmail.com", link: "https://scholar.google.com/citations?user=hHB367EAAAAJ&hl=en",
      topic: "Machine learning for rainfall prediction",
      bio: "Ph.D. in Climate Studies, IIT Bombay. M.E. in Water Resources Engineering from IIEST Shibpur; B.E. in Civil Engineering from Jadavpur University." },

    { name: "Saba Shakeel Raina", group: "Ph.D. Scholars", photo: "images/saba.jpg",
      since: "2022", email: "sabashakeel70@gmail.com", link: "https://www.researchgate.net/profile/Saba-Raina",
      topic: "Geomorphic signatures of landscape evolution",
      bio: "Works on landscape evolution and fluvial geomorphology using numerical modelling, remote sensing, and theory. Master's from NIT Hamirpur; Bachelor's from BGSB University, Rajouri." },

    { name: "Ekant Sarkar", group: "Ph.D. Scholars", photo: "images/ekant.jpg",
      since: "2024", email: "ekant.s@iitb.ac.in", link: "https://sites.google.com/view/ekantsarkar/home",
      topic: "Conceptual flood routing and inundation for large river basins",
      bio: "Developing a computationally efficient conceptual flood routing and inundation model applicable at large scales, including flat floodplains and deltaic regions." },

    { name: "Katari Vijay", group: "Ph.D. Scholars", photo: "images/vijay.jpg",
      since: "2024", email: "vijay.katari@iitb.ac.in", link: "https://github.com/VijayKatari44",
      topic: "Differentiable hydrological modelling; coupling process-based models with machine learning",
      bio: "M.Tech. in Water Resources Engineering from NIT Jaipur; B.Tech. in Civil Engineering from Visvodaya Engineering College, Kavali. Previously a Junior Research Fellow at IIT Kharagpur on real-time flood vulnerability mapping in the Brahmani–Baitarani basin." },

    { name: "Surendra Kumar Sahu", group: "Ph.D. Scholars", photo: "images/surendra.jpg",
      since: "2024", email: "surendra_kumar@iitb.ac.in", link: "https://scholar.google.com/citations?user=vF9G1HAAAAAJ&hl=en",
      topic: "River-inspired design and optimization of water distribution networks",
      bio: "Applies nature-inspired and evolutionary algorithms to water distribution and drainage networks. Master's from IIT Guwahati (landscape evolution of the Dibang basin using Landlab); B.Tech. from GEC Jagdalpur." },

    { name: "Shefali Verma", group: "Ph.D. Scholars", photo: "images/shefali.jpg",
      since: "", email: "civilshefali@gmail.com", link: "",
      topic: "Large Eddy Simulation of the hurricane boundary layer",
      bio: "Research on hurricane boundary layer dynamics: boundary-layer depth estimation, turbulence analysis, and comparison of LES and RANS models." },

    { name: "Amit Umesh Kantode", group: "Ph.D. Scholars", photo: "images/amit.jpg",
      since: "2025", email: "25d0301@iitb.ac.in", link: "",
      topic: "Hydrological modelling and climate change impacts",
      bio: "M.Tech. from IIT Ropar, where he worked on integrating MODFLOW with machine learning for groundwater modelling." },

    { name: "Amruta Chandrashekhar Naik", group: "M.Tech. Students", photo: "images/amruta.jpg",
      since: "", email: "amruta.naik73@gmail.com", link: "",
      topic: "Water Resources Engineering (sponsored M.Tech.)",
      bio: "Junior Civil Engineer, Municipal Council Hinganghat, Wardha." },

    { name: "Rugma Sunil", group: "M.Tech. Students", photo: "images/rugma.jpg",
      since: "", email: "", link: "",
      topic: "", bio: "" },
  ],

  // Former members. Empty = hidden.
  // Example:  { name: "Dr. A. Kumar", degree: "Ph.D. 2023", now: "Assistant Professor, NIT Calicut" },
  alumni: [
  ],

  /* ---------- 6. GROUP LIFE PAGE (field trips & outdoor activities) ---------- */
  // Put the photos in the folder  images/grouplife/
  // Each event is one block. Newest event first. The "Group Life" menu link
  // appears automatically once at least one photo is added.
  groupLifeIntro: "Field trips, site visits and moments outside the lab with the CAM Group.",

  groupLife: [
    { event: "Group Photos", date: "", place: "",
      photos: [
        { file: "images/grouplife/group-1.jpg", caption: "At the IIT Bombay main gate" },
        { file: "images/grouplife/group-2.jpg", caption: "" },
        { file: "images/grouplife/group-3.jpg", caption: "" },
        { file: "images/grouplife/group-4.jpg", caption: "" },
      ] },

    { event: "Lab Celebrations", date: "", place: "",
      photos: [
        { file: "images/grouplife/celebration-1.jpg", caption: "" },
        { file: "images/grouplife/celebration-2.jpg", caption: "" },
        { file: "images/grouplife/celebration-3.jpg", caption: "" },
        { file: "images/grouplife/celebration-4.jpg", caption: "" },
        { file: "images/grouplife/celebration-5.jpg", caption: "" },
      ] },

    { event: "Seminars & Talks", date: "", place: "",
      photos: [
        { file: "images/grouplife/seminar-1.jpg", caption: "" },
        { file: "images/grouplife/seminar-2.jpg", caption: "" },
        { file: "images/grouplife/seminar-3.jpg", caption: "" },
        { file: "images/grouplife/seminar-4.jpg", caption: "" },
      ] },

    { event: "Outings", date: "", place: "",
      photos: [
        { file: "images/grouplife/outing-1.jpg", caption: "Group lunch" },
        { file: "images/grouplife/outing-2.jpg", caption: "" },
      ] },

    // Example (remove the two slashes // at the start of each line to use it):
    // { event: "Field visit to the Indrayani River", date: "March 2026", place: "Lonavala, Maharashtra",
    //   photos: [
    //     { file: "images/grouplife/indrayani-1.jpg", caption: "Group at the river survey site" },
    //     { file: "images/grouplife/indrayani-2.jpg", caption: "Measuring channel cross-sections" },
    //   ] },
  ],

  /* ---------- 7. LSHMS SOFTWARE PAGE ---------- */
  lshms: {
    name:     "LSHMS",
    fullName: "Large Scale Hydrological Modelling System",
    tagline:  "Large-scale, continuous modelling of flood inundation extent and depth.",
    logo:     "images/lshms/lshms-logo.jpg",
    highlights: [
      "Calibration-free",
      "Applicable to ungauged basins (with the Dynamic Budyko model)",
      "Provisional Indian Patent Application No. 202321007807",
    ],

    overview: [
      "LSHMS is a Windows desktop software developed by the CAM Group at IIT Bombay for large-scale continuous inundation modelling. It couples a hydrological model, a runoff routing model and a HAND-based inundation module to produce flood inundation extent and depth maps.",
      "The software has a graphical interface with separate tabs for the DB Model, Terrain Analysis, Routing Model and Spatial analysis, and shows results as maps, data tables and charts. Terrain analysis uses TauDEM, and inundation maps can be animated and saved as .mp4 files.",
    ],

    modules: [
      { title: "Runoff Generation", text: "Gridded runoff is estimated with the Dynamic Budyko (DB) model, which makes LSHMS applicable to ungauged basins." },
      { title: "Runoff Routing",    text: "An iterative routing model (IRM) routes runoff to the basin outlet using travel times, updating flow velocity (v = c·Q^0.4) until it converges." },
      { title: "Inundation Mapping", text: "Inundation depth is computed at every point as Dᵢ = H − D, where H is the routed flow depth and D is the Height Above Nearest Drainage (HAND)." },
    ],

    figures: [
      { file: "images/lshms/method-hand.png",    title: "Calculation of inundation depth",
        caption: "Step 1: compute HAND (D). Step 2: route the runoff (Q) to obtain flow depth (H). Step 3: inundation depth Dᵢ = H − D." },
      { file: "images/lshms/dem-processing.png", title: "Pre-processing: DEM and HAND raster",
        caption: "(a) DEM, (b) filled DEM, (c) flow direction, (d) flow accumulation, (e) drainage link, (f) nearest drainage pixel, (g) calculated HAND." },
      { file: "images/lshms/irm-workflow.png",   title: "Iterative routing model (IRM)",
        caption: "Gridded runoff is routed to the outlet; velocity is updated from discharge until convergence, giving the final discharge at the outlet." },
    ],

    screenshots: [
      { file: "images/lshms/gui-runoff.png",     caption: "Runoff estimation with the DB model (runoff raster over India, 26 September 2016)" },
      { file: "images/lshms/gui-inundation.png", caption: "Inundation mapping for a selected extent; animations can be saved as .mp4" },
    ],

    caseStudy: {
      title: "2018 Kerala Floods, India",
      image: "images/lshms/kerala-validation.jpg",
      text:  "LSHMS was compared with the hydrodynamic model TUFLOW for the 2018 Kerala floods. It captured the observed flood extent with a similar fit while running in minutes instead of hours.",
      compare: [
        { label: "TUFLOW", runtime: "10 hours",  fa: "47.4%" },
        { label: "LSHMS",  runtime: "5 minutes", fa: "45.9%" },
      ],
      reference: "Unnithan et al., 2024",
    },

    workshop: {
      title: "Two-day workshop on Advanced Hydrological Modelling",
      date:  "14–15 March 2026",
      place: "IIT Bombay",
      text:  "Hands-on training on LSHMS, organised by Prof. Basudev Biswal and the CAM Group.",
      image: "images/lshms/workshop-2026.jpg",
    },

    /* Installation */
    installer:  "downloads/LSHMS_installer.exe",   // file offered for download
    sampleData: "",                                 // optional link to sample data (e.g. Google Drive); "" = hidden
    requireLicenceRequest: true,                    // ask for name/email before download (request goes to the email above)
    requirements: [
      { text: "Windows, 64-bit", link: "" },
      { text: "Python 3.13 (64-bit)", link: "https://www.python.org/downloads/windows/" },
      { text: "TauDEM 5.4", link: "https://hydrology.usu.edu/taudem/taudem5/downloads.html" },
      { text: "Internet connection during installation (Python packages and licence activation)", link: "" },
    ],
    installSteps: [
      "Install Python 3.13 (64-bit) and TauDEM 5.4.",
      "Download the LSHMS installer and run it.",
      "The installer creates a Python environment and installs the required packages.",
      "Enter the licence key you received by email to activate LSHMS.",
    ],
  },
};
