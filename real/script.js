/* =====================================================
   GHSS Gangonahalli — Full Website Script
   Language Toggle: English <-> ಕನ್ನಡ (Kannada)
   ===================================================== */

/* ── TRANSLATION DATA ─────────────────────────────── */
const translations = {
  en: {
    /* TOP BAR */
    topbarText: "Official Website | Government of Karnataka | Department of School Education",

    /* TICKER */
    tickerLbl: "Latest News",
    tickerItems: [
      "📢 Annual Day Celebration on 15th August — All students must attend.",
      "📋 SSLC Exam Schedule 2025 released — Check Notice Board.",
      "🏆 Our students secured 100% pass in SSLC 2024 Board Exams.",
      "📚 Free textbooks distribution for Classes 8, 9 & 10 started.",
      "🎓 Scholarship applications open — Last date: 30th June 2025.",
      "🌿 School cleanliness drive every Saturday — Participation mandatory."
    ],

    /* HEADER */
    schoolName: "Government Higher Secondary School",
    schoolLoc: "Gangonahalli, Magadi Taluk, Bengaluru Rural",
    schoolAffil: "Affiliated to KSEEB | Est. 1965 | DISE Code: 29110101105",
    langLabel: "ಕನ್ನಡ",

    /* NAVBAR */
    nHome: "Home",
    nAbout: "About Us",
    nFaculty: "Faculty",
    nGallery: "Gallery",
    nNotices: "Notices",
    nStudy: "Study Materials",
    nTour: "Virtual Tour",
    nContact: "Contact",

    /* HOME HERO */
    hBadge: "Government of Karnataka — Since 1965",
    hTitle: "Government Higher<br>Secondary School",
    hSub: "Gangonahalli, Magadi Taluk",
    hDesc: "Providing free, quality education to students of Gangonahalli and surrounding villages since 1965. Recognised for academic excellence, cultural richness and holistic student development.",
    s1: "Students",
    s2: "Faculty",
    s3: "Free Education",
    s4: "Established",
    hBtn1: "About School",
    hBtn2: "Virtual Tour",

    /* HOME CARDS */
    hc1Title: "Study Materials",
    hc1Desc: "Download notes, previous year question papers and study resources for Classes 8, 9 and 10 — all subjects covered.",
    ca1: "Explore",
    hc2Title: "Notices & Circulars",
    hc2Desc: "Stay updated with school notices, exam schedules, scholarship information and government circulars.",
    ca2: "View All",
    hc3Title: "Meet Our Faculty",
    hc3Desc: "Our dedicated team of 8 qualified teachers committed to shaping the next generation of Karnataka's leaders.",
    ca3: "Meet Team",

    /* NOTICES PREVIEW */
    npHead: "Recent Notices",
    npSub: "Important announcements and circulars",
    npBtn: "View All Notices",

    /* ABOUT */
    aboutBadge: "About Our School",
    aboutTitle: "Shaping Futures Since 1965",
    aboutDesc: "Government Higher Secondary School, Gangonahalli was established in 1965 under the Department of School Education, Government of Karnataka. Located in the heart of rural Bengaluru, we serve students from Gangonahalli and over 15 surrounding villages.",
    aboutMission: "Our mission is to provide accessible, quality education to every child regardless of economic background, empowering them to become responsible citizens and future leaders of Karnataka.",
    infoTitle: "School Information",
    i1Label: "School Name",
    i1Val: "Govt. Higher Secondary School, Gangonahalli",
    i2Label: "Established",
    i2Val: "1965",
    i3Label: "Medium of Instruction",
    i3Val: "Kannada Medium",
    i4Label: "Classes Offered",
    i4Val: "8th to 10th Standard",
    i5Label: "DISE Code",
    i5Val: "29110101105",
    i6Label: "Affiliation",
    i6Val: "Karnataka Secondary Education Examination Board (KSEEB)",
    i7Label: "Type",
    i7Val: "Government Co-educational School",
    i8Label: "Management",
    i8Val: "Department of School Education, Govt. of Karnataka",
    facilTitle: "Facilities & Infrastructure",
    fac1: "Modern Classrooms",
    fac2: "School Library",
    fac3: "Sports Ground",
    fac4: "Computer Lab",
    fac5: "Mid-Day Meal",
    fac6: "Drinking Water",
    fac7: "Clean Toilets",
    fac8: "Ramp Access",

    /* FACULTY */
    facBadge: "Our Teaching Staff",
    facTitle: "Dedicated Educators",
    facSub: "Meet our team of qualified and experienced teachers committed to student success.",

    /* GALLERY */
    galBadge: "School Gallery",
    galTitle: "Moments & Memories",
    galSub: "Capturing the vibrant life and achievements of GHSS Gangonahalli.",

    /* NOTICES */
    notBadge: "Notices & Circulars",
    notTitle: "Official Announcements",
    notSub: "Stay updated with the latest school notices, circulars and important information.",

    /* STUDY MATERIALS */
    studyBadge: "Study Materials",
    studyTitle: "Learning Resources",
    studySub: "Free study materials, notes and question papers for Classes 8, 9 and 10.",

    /* VIRTUAL TOUR */
    tourBadge: "Virtual Tour",
    tourTitle: "Explore Our Campus",
    tourSub: "Take a virtual walk through our school and its facilities.",

    /* CONTACT */
    conBadge: "Contact Us",
    conTitle: "Get In Touch",
    conSub: "We are happy to answer your questions. Reach us through any of the following.",
    conCard1H: "School Contact Details",
    conCard2H: "Staff Directory",
    addrHead: "Address",
    addrVal: "Gangonahalli, Magadi Taluk, Bengaluru Rural District, Karnataka — 562131, India",
    phoneHead: "Phone Numbers",
    phoneVal: "Office: +91 94814 05667<br>Helpline: +91 63991 01815",
    emailHead: "Email",
    timingsHead: "School Timings",
    timingsVal: "Monday – Friday: 9:30 AM – 4:30 PM<br>Saturday: 9:30 AM – 1:30 PM<br>Sunday & Holidays: Closed",
    admEnqHead: "📋 Admission Enquiry",
    admEnqDesc: "For admissions to Classes 8, 9 and 10, contact the school office between 10 AM – 3 PM on working days. Bring original TC, Aadhar, caste certificate and previous year marks card.",
    roleHM: "Headmaster",
    roleHindi: "Hindi Teacher",
    roleSS: "Social Science",
    roleKannada: "Kannada Teacher",
    roleSci: "Science Teacher",
    roleMath: "Mathematics",

    /* FOOTER */
    fSchool: "GHSS Gangonahalli",
    fDesc: "Government Higher Secondary School, Gangonahalli — committed to free, quality education for rural Karnataka since 1965. Under Dept. of School Education & Literacy, Govt. of Karnataka.",
    fQL: "Quick Links",
    fCopyright: "© 2025 Government Higher Secondary School, Gangonahalli. All Rights Reserved.",
    fStamp: "Official School Website | Karnataka Govt."
  },

  kn: {
    /* TOP BAR */
    topbarText: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ | ಕರ್ನಾಟಕ ಸರ್ಕಾರ | ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆ",

    /* TICKER */
    tickerLbl: "ಇತ್ತೀಚಿನ ಸುದ್ದಿ",
    tickerItems: [
      "📢 ಆಗಸ್ಟ್ 15 ರಂದು ವಾರ್ಷಿಕ ದಿನಾಚರಣೆ — ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು ಹಾಜರಾಗಬೇಕು.",
      "📋 SSLC ಪರೀಕ್ಷಾ ಸಮಯಪಟ್ಟಿ 2025 ಬಿಡುಗಡೆ — ಸೂಚನಾ ಫಲಕ ನೋಡಿ.",
      "🏆 ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿಗಳು SSLC 2024 ರಲ್ಲಿ 100% ಫಲಿತಾಂಶ ಸಾಧಿಸಿದ್ದಾರೆ.",
      "📚 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಗಳಿಗೆ ಉಚಿತ ಪಠ್ಯಪುಸ್ತಕ ವಿತರಣೆ ಆರಂಭವಾಗಿದೆ.",
      "🎓 ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಅರ್ಜಿ ತೆರೆದಿದೆ — ಕೊನೆಯ ದಿನಾಂಕ: ಜೂನ್ 30, 2025.",
      "🌿 ಪ್ರತಿ ಶನಿವಾರ ಶಾಲೆ ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನ — ಭಾಗವಹಿಸುವಿಕೆ ಕಡ್ಡಾಯ."
    ],

    /* HEADER */
    schoolName: "ಸರ್ಕಾರಿ ಪ್ರೌಢ ಶಾಲೆ",
    schoolLoc: "ಗಂಗೋನಹಳ್ಳಿ, ಮಾಗಡಿ ತಾಲ್ಲೂಕು, ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ",
    schoolAffil: "KSEEB ಸಂಯೋಜಿತ | ಸ್ಥಾ. 1965 | DISE ಸಂಕೇತ: 29110101105",
    langLabel: "English",

    /* NAVBAR */
    nHome: "ಮುಖಪುಟ",
    nAbout: "ನಮ್ಮ ಬಗ್ಗೆ",
    nFaculty: "ಶಿಕ್ಷಕರು",
    nGallery: "ಗ್ಯಾಲರಿ",
    nNotices: "ಸೂಚನೆಗಳು",
    nStudy: "ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ",
    nTour: "ವರ್ಚುವಲ್ ಟೂರ್",
    nContact: "ಸಂಪರ್ಕ",

    /* HOME HERO */
    hBadge: "ಕರ್ನಾಟಕ ಸರ್ಕಾರ — 1965 ರಿಂದ",
    hTitle: "ಸರ್ಕಾರಿ ಪ್ರೌಢ<br>ಶಾಲೆ",
    hSub: "ಗಂಗೋನಹಳ್ಳಿ, ಮಾಗಡಿ ತಾಲ್ಲೂಕು",
    hDesc: "1965 ರಿಂದ ಗಂಗೋನಹಳ್ಳಿ ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಹಳ್ಳಿಗಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ, ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ ನೀಡುತ್ತಿದ್ದೇವೆ. ಶೈಕ್ಷಣಿಕ ಶ್ರೇಷ್ಠತೆ, ಸಾಂಸ್ಕೃತಿಕ ಸಮೃದ್ಧಿ ಮತ್ತು ಸಮಗ್ರ ವಿದ್ಯಾರ್ಥಿ ಅಭಿವೃದ್ಧಿಗೆ ಮಾನ್ಯತೆ ಪಡೆದಿದೆ.",
    s1: "ವಿದ್ಯಾರ್ಥಿಗಳು",
    s2: "ಶಿಕ್ಷಕರು",
    s3: "ಉಚಿತ ಶಿಕ್ಷಣ",
    s4: "ಸ್ಥಾಪನೆ",
    hBtn1: "ಶಾಲೆ ಬಗ್ಗೆ",
    hBtn2: "ವರ್ಚುವಲ್ ಟೂರ್",

    /* HOME CARDS */
    hc1Title: "ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ",
    hc1Desc: "8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಗಳ ಟಿಪ್ಪಣಿಗಳು, ಹಿಂದಿನ ವರ್ಷದ ಪ್ರಶ್ನೆ ಪತ್ರಿಕೆಗಳು ಮತ್ತು ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ — ಎಲ್ಲಾ ವಿಷಯಗಳಿಗೆ.",
    ca1: "ತೆರೆದು ನೋಡಿ",
    hc2Title: "ಸೂಚನೆಗಳು ಮತ್ತು ಪರಿಚಲನೆಗಳು",
    hc2Desc: "ಶಾಲಾ ಸೂಚನೆಗಳು, ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ, ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಮಾಹಿತಿ ಮತ್ತು ಸರ್ಕಾರಿ ಪರಿಚಲನೆಗಳೊಂದಿಗೆ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.",
    ca2: "ಎಲ್ಲಾ ನೋಡಿ",
    hc3Title: "ನಮ್ಮ ಶಿಕ್ಷಕರನ್ನು ಭೇಟಿಯಾಗಿ",
    hc3Desc: "ಕರ್ನಾಟಕದ ಮುಂದಿನ ಪೀಳಿಗೆಯನ್ನು ರೂಪಿಸಲು ಬದ್ಧರಾಗಿರುವ 8 ಅರ್ಹ ಶಿಕ್ಷಕರ ತಂಡ.",
    ca3: "ತಂಡ ನೋಡಿ",

    /* NOTICES PREVIEW */
    npHead: "ಇತ್ತೀಚಿನ ಸೂಚನೆಗಳು",
    npSub: "ಪ್ರಮುಖ ಘೋಷಣೆಗಳು ಮತ್ತು ಪರಿಚಲನೆಗಳು",
    npBtn: "ಎಲ್ಲಾ ಸೂಚನೆಗಳನ್ನು ನೋಡಿ",

    /* ABOUT */
    aboutBadge: "ನಮ್ಮ ಶಾಲೆಯ ಬಗ್ಗೆ",
    aboutTitle: "1965ರಿಂದ ಭವಿಷ್ಯ ನಿರ್ಮಾಣ",
    aboutDesc1: "ಗಂಗೋನಹಳ್ಳಿ ಸರ್ಕಾರಿ ಪ್ರೌಢ ಶಾಲೆಯನ್ನು 1965ರಲ್ಲಿ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆಯಡಿಯಲ್ಲಿ ಸ್ಥಾಪಿಸಲಾಯಿತು.",
    aboutDesc2: "ನಾವು ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣವನ್ನು ನೀಡುತ್ತಿದ್ದು, ಶೈಕ್ಷಣಿಕ ಸಾಧನೆ, ಶಿಸ್ತು, ನಾಯಕತ್ವ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮಗ್ರ ಅಭಿವೃದ್ಧಿಗೆ ಒತ್ತು ನೀಡುತ್ತೇವೆ.",
    stat1: "ಸ್ಥಾಪನೆ",
    stat2: "ವಿದ್ಯಾರ್ಥಿಗಳು",
    stat3: "ಶಿಕ್ಷಕರು",
    stat4: "ಉಚಿತ ಶಿಕ್ಷಣ",
    visionTitle: "ನಮ್ಮ ದೃಷ್ಟಿ",
    visionDesc: "ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ, ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಮೌಲ್ಯಗಳ ಮೂಲಕ ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಸಬಲಗೊಳಿಸುವುದು.",
    missionTitle: "ನಮ್ಮ ಧ್ಯೇಯ",
    mission1: "ಉಚಿತ ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ ನೀಡುವುದು",
    mission2: "ಡಿಜಿಟಲ್ ಕಲಿಕೆಗೆ ಉತ್ತೇಜನ",
    mission3: "ಕ್ರೀಡೆ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಚಟುವಟಿಕೆಗಳಿಗೆ ಬೆಂಬಲ",
    mission4: "ಶಿಸ್ತು ಮತ್ತು ನಾಯಕತ್ವ ಬೆಳೆಸುವುದು",
    hmRole: "ಮುಖ್ಯ ಶಿಕ್ಷಕರು",
    hmQuote: "ಶಿಕ್ಷಣವು ಯಶಸ್ವಿ ಭವಿಷ್ಯದ ಅಡಿಪಾಯವಾಗಿದೆ.",
    hmMsg1: "ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೂ ಸಮಾನ ಶಿಕ್ಷಣಾವಕಾಶಗಳನ್ನು ನೀಡಲು ನಮ್ಮ ಶಾಲೆ ಬದ್ಧವಾಗಿದೆ.",
    hmMsg2: "ನಾವು ಶೈಕ್ಷಣಿಕ ಸಾಧನೆ, ಶಿಸ್ತು, ಕ್ರೀಡೆ ಮತ್ತು ವ್ಯಕ್ತಿತ್ವ ಅಭಿವೃದ್ಧಿಗೆ ಒತ್ತು ನೀಡುತ್ತೇವೆ.",
    historyTitle: "ಶಾಲೆಯ ಇತಿಹಾಸ",
    historyHead1: "ಶಾಲೆ ಸ್ಥಾಪನೆ",
    historyDesc1: "ಗಂಗೋನಹಳ್ಳಿ ಸರ್ಕಾರಿ ಪ್ರೌಢ ಶಾಲೆಯನ್ನು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆಯಡಿಯಲ್ಲಿ ಸ್ಥಾಪಿಸಲಾಯಿತು.",
    historyHead2: "ಮೂಲಸೌಕರ್ಯ ಅಭಿವೃದ್ಧಿ",
    historyDesc2: "ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಹೊಸ ತರಗತಿಗಳು, ಗ್ರಂಥಾಲಯ ಮತ್ತು ಕ್ರೀಡಾ ಸೌಲಭ್ಯಗಳನ್ನು ಅಭಿವೃದ್ಧಿಪಡಿಸಲಾಯಿತು.",
    historyHead3: "ಡಿಜಿಟಲ್ ಶಿಕ್ಷಣ",
    historyDesc3: "ಕಂಪ್ಯೂಟರ್ ಶಿಕ್ಷಣ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಕಲಿಕಾ ಸೌಲಭ್ಯಗಳನ್ನು ಪರಿಚಯಿಸಲಾಯಿತು.",
    facilityTitle: "ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಮೂಲಸೌಕರ್ಯ",
    facility1: "ಆಧುನಿಕ ತರಗತಿಗಳು",
    facilityDesc1: "ಉತ್ತಮ ಕಲಿಕೆಗೆ ವಿಶಾಲ ಮತ್ತು ಗಾಳಿಯಾಡುವ ತರಗತಿಗಳು.",
    facility2: "ಗ್ರಂಥಾಲಯ",
    facilityDesc2: "ಪುಸ್ತಕಗಳು ಮತ್ತು ಅಧ್ಯಯನ ಸಾಮಗ್ರಿಗಳ ದೊಡ್ಡ ಸಂಗ್ರಹ.",
    facility3: "ಕಂಪ್ಯೂಟರ್ ಲ್ಯಾಬ್",
    facilityDesc3: "ಡಿಜಿಟಲ್ ಶಿಕ್ಷಣ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಕಲಿಕೆ ಸೌಲಭ್ಯಗಳು.",
    facility4: "ಕ್ರೀಡಾಂಗಣ",
    facilityDesc4: "ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಕ್ರೀಡೆ ಮತ್ತು ದೈಹಿಕ ಚಟುವಟಿಕೆಗಳು.",
    facility5: "ಮಧ್ಯಾಹ್ನ ಊಟ",
    facilityDesc5: "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪ್ರತಿದಿನ ಪೌಷ್ಟಿಕ ಆಹಾರ ಒದಗಿಸಲಾಗುತ್ತದೆ.",
    facility6: "ಕುಡಿಯುವ ನೀರು",
    facilityDesc6: "ಶುದ್ಧ ಮತ್ತು ಸುರಕ್ಷಿತ ಕುಡಿಯುವ ನೀರಿನ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ.",
    achieveTitle: "ಶಾಲೆಯ ಸಾಧನೆಗಳು",
    achieve1: "SSLC ಫಲಿತಾಂಶಗಳು",
    achieveDesc1: "ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಶೈಕ್ಷಣಿಕ ಸಾಧನೆ.",
    achieve2: "ಕ್ರೀಡಾ ಚಟುವಟಿಕೆಗಳು",
    achieveDesc2: "ವಿದ್ಯಾರ್ಥಿಗಳು ತಾಲೂಕು ಮತ್ತು ಜಿಲ್ಲಾ ಮಟ್ಟದ ಕ್ರೀಡಾಕೂಟಗಳಲ್ಲಿ ಭಾಗವಹಿಸುತ್ತಾರೆ.",
    achieve3: "ಡಿಜಿಟಲ್ ಶಿಕ್ಷಣ",
    achieveDesc3: "ಕಂಪ್ಯೂಟರ್ ಆಧಾರಿತ ಕಲಿಕೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪರಿಚಯಿಸಲಾಗಿದೆ.",
    achieve4: "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
    achieveDesc4: "ವಿದ್ಯಾರ್ಥಿಗಳು ಸಾಂಸ್ಕೃತಿಕ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿ ಭಾಗವಹಿಸುತ್ತಾರೆ.",

    /* FACULTY */
    facBadge: "ನಮ್ಮ ಬೋಧನಾ ಸಿಬ್ಬಂದಿ",
    facTitle: "ಮೀಸಲಾದ ಶಿಕ್ಷಕರು",
    facSub: "ವಿದ್ಯಾರ್ಥಿಗಳ ಯಶಸ್ಸಿಗೆ ಬದ್ಧರಾದ ಅರ್ಹ ಮತ್ತು ಅನುಭವಿ ಶಿಕ್ಷಕರ ತಂಡ.",

    /* GALLERY */
    galBadge: "ಶಾಲಾ ಗ್ಯಾಲರಿ",
    galTitle: "ಕ್ಷಣಗಳು ಮತ್ತು ನೆನಪುಗಳು",
    galSub: "GHSS ಗಂಗೋನಹಳ್ಳಿಯ ಜೀವಂತ ಜೀವನ ಮತ್ತು ಸಾಧನೆಗಳನ್ನು ಸೆರೆಹಿಡಿಯುತ್ತಿದ್ದೇವೆ.",

    /* NOTICES */
    notice1Title: "SSLC ಅಂತಿಮ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ ಬಿಡುಗಡೆ",
    notice1Desc: "ಕರ್ನಾಟಕ ಶಾಲಾ ಪರೀಕ್ಷಾ ಮಂಡಳಿಯು SSLC ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡಿದೆ.",
    notice2Title: "ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು ಆರಂಭ",
    notice2Desc: "ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಕಚೇರಿಯ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
    notice3Title: "ವಾರ್ಷಿಕ ಕ್ರೀಡಾಕೂಟ ಪ್ರಕಟಣೆ",
    notice3Desc: "ಈ ತಿಂಗಳಲ್ಲಿ ವಾರ್ಷಿಕ ಕ್ರೀಡಾ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ನಡೆಯಲಿವೆ.",

    /* STUDY MATERIALS */
    /* STUDY MATERIALS */

    /* STUDY MATERIALS — tabs & subjects */
    studyBadge: "ಅಧ್ಯಯನ ಸಾಮಗ್ರಿಗಳು", studyTitle: "ಕಲಿಕಾ ಸಂಪನ್ಮೂಲಗಳು",
    studySub: "8ನೇ, 9ನೇ ಮತ್ತು 10ನೇ ತರಗತಿಗಳ ಪಠ್ಯಪುಸ್ತಕಗಳು ಮತ್ತು ಪ್ರಶ್ನೆ ಪತ್ರಿಕೆಗಳು",
    tab8: "8ನೇ ತರಗತಿ", tab9: "9ನೇ ತರಗತಿ", tab10: "10ನೇ ತರಗತಿ",
    subKannada: "ಕನ್ನಡ", subEnglish: "ಇಂಗ್ಲಿಷ್", subHindi: "ಹಿಂದಿ",
    subMaths: "ಗಣಿತ", subScience: "ವಿಜ್ಞಾನ", subSocial: "ಸಾಮಾಜಿಕ ವಿಜ್ಞಾನ",
    subPhysical: "ದೈಹಿಕ ಶಿಕ್ಷಣ",
    labelPart1: "ಭಾಗ 1 ಪುಸ್ತಕ", labelPart2: "ಭಾಗ 2 ಪುಸ್ತಕ",
    labelQP: "ಹಿಂದಿನ ಪ್ರಶ್ನೆ ಪತ್ರಿಕೆಗಳು", labelPrev: "ಹಿಂದಿನ ವರ್ಷದ ಪ್ರಶ್ನೆ ಪತ್ರಿಕೆಗಳು",
    downloadBtn: "ಡೌನ್‌ಲೋಡ್",

    /* VIRTUAL TOUR */
    tourBadge: "ವರ್ಚುವಲ್ ಟೂರ್",
    tourTitle: "ನಮ್ಮ ಆವರಣ ಅನ್ವೇಷಿಸಿ",
    tourSub: "ನಮ್ಮ ಶಾಲೆ ಮತ್ತು ಅದರ ಸೌಲಭ್ಯಗಳ ಮೂಲಕ ವರ್ಚುವಲ್ ಪ್ರವಾಸ ಮಾಡಿ.",

    /* CONTACT */
    conBadge: "ಸಂಪರ್ಕಿಸಿ",
    conTitle: "ಸಂಪರ್ಕದಲ್ಲಿರಿ",
    conSub: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲು ನಾವು ಸಂತೋಷಪಡುತ್ತೇವೆ. ಕೆಳಗಿನ ಯಾವುದಾದರೊಂದರ ಮೂಲಕ ತಲುಪಿ.",
    conCard1H: "ಶಾಲಾ ಸಂಪರ್ಕ ವಿವರಗಳು",
    conCard2H: "ಸಿಬ್ಬಂದಿ ಪಟ್ಟಿ",
    addrHead: "ವಿಳಾಸ",
    addrVal: "ಗಂಗೋನಹಳ್ಳಿ, ಮಾಗಡಿ ತಾಲ್ಲೂಕು, ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ — 562131, ಭಾರತ",
    phoneHead: "ದೂರವಾಣಿ ಸಂಖ್ಯೆಗಳು",
    phoneVal: "ಕಚೇರಿ: +91 94814 05667<br>ಸಹಾಯವಾಣಿ: +91 63991 01815",
    emailHead: "ಇ-ಮೇಲ್",
    timingsHead: "ಶಾಲಾ ಸಮಯ",
    timingsVal: "ಸೋಮ – ಶುಕ್ರ: ಬೆಳಿಗ್ಗೆ 9:30 – ಸಂಜೆ 4:30<br>ಶನಿವಾರ: ಬೆಳಿಗ್ಗೆ 9:30 – ಮಧ್ಯಾಹ್ನ 1:30<br>ಭಾನುವಾರ ಮತ್ತು ರಜಾ ದಿನಗಳು: ಮುಚ್ಚಿರುತ್ತದೆ",
    admEnqHead: "📋 ಪ್ರವೇಶ ವಿಚಾರಣೆ",
    admEnqDesc: "8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಗಳ ಪ್ರವೇಶಕ್ಕಾಗಿ, ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಬೆಳಿಗ್ಗೆ 10 – ಮಧ್ಯಾಹ್ನ 3 ರ ನಡುವೆ ಶಾಲಾ ಕಚೇರಿಗೆ ಸಂಪರ್ಕಿಸಿ. ಮೂಲ TC, ಆಧಾರ, ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಹಿಂದಿನ ವರ್ಷದ ಅಂಕ ಪತ್ರ ತನ್ನಿ.",
    roleHM: "ಮುಖ್ಯೋಪಾಧ್ಯಾಯರು",
    roleHindi: "ಹಿಂದಿ ಶಿಕ್ಷಕರು",
    roleSS: "ಸಮಾಜ ವಿಜ್ಞಾನ",
    roleKannada: "ಕನ್ನಡ ಶಿಕ್ಷಕರು",
    roleSci: "ವಿಜ್ಞಾನ ಶಿಕ್ಷಕರು",
    roleMath: "ಗಣಿತ",

    /* FOOTER */
    fSchool: "GHSS ಗಂಗೋನಹಳ್ಳಿ",
    fDesc: "ಸರ್ಕಾರಿ ಪ್ರೌಢ ಶಾಲೆ, ಗಂಗೋನಹಳ್ಳಿ — 1965 ರಿಂದ ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕಕ್ಕೆ ಉಚಿತ, ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣಕ್ಕೆ ಬದ್ಧ. ಶಾಲಾ ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಕ್ಷರತಾ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಅಡಿ.",
    fQL: "ತ್ವರಿತ ಕೊಂಡಿಗಳು",
    fCopyright: "© 2025 ಸರ್ಕಾರಿ ಪ್ರೌಢ ಶಾಲೆ, ಗಂಗೋನಹಳ್ಳಿ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
    fStamp: "ಅಧಿಕೃತ ಶಾಲಾ ವೆಬ್‌ಸೈಟ್ | ಕರ್ನಾಟಕ ಸರ್ಕಾರ"
  }
};

/* ── LANGUAGE STATE ───────────────────────────────── */
let currentLang = 'en';

/* ── APPLY TRANSLATIONS ───────────────────────────── */
function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;

  /* Helper: set innerHTML for an element by ID */
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.innerHTML = val;
  };

  /* ── TOP BAR ── */
  set('topbarText', t.topbarText);

  /* ── TICKER ── */
  set('tickerLbl', t.tickerLbl);
  tickerItems = t.tickerItems;
  buildTicker();

  /* ── HEADER ── */
  set('schoolName', t.schoolName);
  set('schoolLoc', t.schoolLoc);
  set('schoolAffil', t.schoolAffil);
  set('langLabel', t.langLabel);

  /* ── NAVBAR ── */
  set('nHome', t.nHome);
  set('nAbout', t.nAbout);
  set('nFaculty', t.nFaculty);
  set('nGallery', t.nGallery);
  set('nNotices', t.nNotices);
  set('nStudy', t.nStudy);
  set('nTour', t.nTour);
  set('nContact', t.nContact);

  /* ── HOME HERO ── */
  set('hBadge', t.hBadge);
  set('hTitle', t.hTitle);
  set('hSub', t.hSub);
  set('hDesc', t.hDesc);
  set('s1', t.s1);
  set('s2', t.s2);
  set('s3', t.s3);
  set('s4', t.s4);
  set('hBtn1', t.hBtn1);
  set('hBtn2', t.hBtn2);

  /* ── HOME CARDS ── */
  set('hc1Title', t.hc1Title);
  set('hc1Desc', t.hc1Desc);
  set('ca1', t.ca1 + ' <i class="fas fa-arrow-right"></i>');
  set('hc2Title', t.hc2Title);
  set('hc2Desc', t.hc2Desc);
  set('ca2', t.ca2 + ' <i class="fas fa-arrow-right"></i>');
  set('hc3Title', t.hc3Title);
  set('hc3Desc', t.hc3Desc);
  set('ca3', t.ca3 + ' <i class="fas fa-arrow-right"></i>');

  /* ── NOTICES PREVIEW ── */
  set('notice1Title', t.notice1Title);
  set('notice1Desc', t.notice1Desc);

  set('notice2Title', t.notice2Title);
  set('notice2Desc', t.notice2Desc);

  set('notice3Title', t.notice3Title);
  set('notice3Desc', t.notice3Desc);


  /* ── ABOUT ── */
  set('aboutBadge', t.aboutBadge);
  set('aboutTitle', t.aboutTitle);
  set('aboutDesc1', t.aboutDesc1);
  set('aboutDesc2', t.aboutDesc2);

  set('stat1', t.stat1);
  set('stat2', t.stat2);
  set('stat3', t.stat3);
  set('stat4', t.stat4);

  set('visionTitle', t.visionTitle);
  set('visionDesc', t.visionDesc);

  set('missionTitle', t.missionTitle);

  set('mission1', t.mission1);
  set('mission2', t.mission2);
  set('mission3', t.mission3);
  set('mission4', t.mission4);

  set('hmRole', t.hmRole);
  set('hmQuote', t.hmQuote);
  set('hmMsg1', t.hmMsg1);
  set('hmMsg2', t.hmMsg2);

  set('historyTitle', t.historyTitle);

  set('historyHead1', t.historyHead1);
  set('historyDesc1', t.historyDesc1);

  set('historyHead2', t.historyHead2);
  set('historyDesc2', t.historyDesc2);

  set('historyHead3', t.historyHead3);
  set('historyDesc3', t.historyDesc3);

  set('facilityTitle', t.facilityTitle);

  set('facility1', t.facility1);
  set('facilityDesc1', t.facilityDesc1);

  set('facility2', t.facility2);
  set('facilityDesc2', t.facilityDesc2);

  set('facility3', t.facility3);
  set('facilityDesc3', t.facilityDesc3);

  set('facility4', t.facility4);
  set('facilityDesc4', t.facilityDesc4);

  set('facility5', t.facility5);
  set('facilityDesc5', t.facilityDesc5);

  set('facility6', t.facility6);
  set('facilityDesc6', t.facilityDesc6);

  set('achieveTitle', t.achieveTitle);

  set('achieve1', t.achieve1);
  set('achieveDesc1', t.achieveDesc1);

  set('achieve2', t.achieve2);
  set('achieveDesc2', t.achieveDesc2);

  set('achieve3', t.achieve3);
  set('achieveDesc3', t.achieveDesc3);

  set('achieve4', t.achieve4);
  set('achieveDesc4', t.achieveDesc4);
  /* ── FACULTY ── */
  set('facBadge', t.facBadge);
  set('facTitle', t.facTitle);
  set('facSub', t.facSub);

  /* ── GALLERY ── */
  set('galBadge', t.galBadge);
  set('galTitle', t.galTitle);
  set('galSub', t.galSub);

  /* ── NOTICES ── */
  set('notBadge', t.notBadge);
  set('notTitle', t.notTitle);
  set('notSub', t.notSub);

  /* ── STUDY MATERIALS ── */
  set('studyBadge', t.studyBadge);
  set('studyTitle', t.studyTitle);
  set('studySub', t.studySub);

  set('class8Text', t.class8);
  set('class9Text', t.class9);
  set('class10Text', t.class10);

  set('subKannada', t.subKannada);
  set('subEnglish', t.subEnglish);
  set('subHindi', t.subHindi);
  set('subMaths', t.subMaths);
  set('subScience', t.subScience);
  set('subSocial', t.subSocial);
  set('subPhysical', t.subPhysical);

  /* ── VIRTUAL TOUR ── */
  set('tourBadge', t.tourBadge);
  set('tourTitle', t.tourTitle);
  set('tourSub', t.tourSub);

  /* ── CONTACT ── */
  set('conBadge', t.conBadge);
  set('conTitle', t.conTitle);
  set('conSub', t.conSub);
  set('conCard1H', t.conCard1H);
  set('conCard2H', t.conCard2H);
  set('addrHead', t.addrHead);
  set('addrVal', t.addrVal);
  set('phoneHead', t.phoneHead);
  set('phoneVal', t.phoneVal);
  set('emailHead', t.emailHead);
  set('timingsHead', t.timingsHead);
  set('timingsVal', t.timingsVal);
  set('admEnqHead', t.admEnqHead);
  set('admEnqDesc', t.admEnqDesc);
  set('roleHM', t.roleHM);
  set('roleHindi', t.roleHindi);
  set('roleSS', t.roleSS);
  set('roleKannada', t.roleKannada);
  set('roleSci', t.roleSci);
  set('roleMath', t.roleMath);

  /* ── FOOTER ── */
  set('fSchool', t.fSchool);
  set('fDesc', t.fDesc);
  set('fQL', t.fQL);
  set('fCopyright', t.fCopyright);
  set('fStamp', t.fStamp);

  /* Update html lang attribute */
  document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
}

/* ── LANGUAGE TOGGLE ──────────────────────────────── */
/* ── TICKER ───────────────────────────────────────── */
let tickerItems = translations.en.tickerItems;
let tickerIndex = 0;
let tickerTimer = null;

function buildTicker() {
  const slides = document.getElementById('tickerSlides');
  const dots = document.getElementById('tickerDots');
  if (!slides || !dots) return;

  slides.innerHTML = '';
  dots.innerHTML = '';

  tickerItems.forEach((item, i) => {
    const slide = document.createElement('div');
    slide.className = 'ticker-slide' + (i === tickerIndex ? ' active' : '');
    slide.textContent = item;
    slides.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'ticker-dot' + (i === tickerIndex ? ' active' : '');
    dot.addEventListener('click', () => goToTicker(i));
    dots.appendChild(dot);
  });
}

function goToTicker(i) {
  const slides = document.querySelectorAll('.ticker-slide');
  const dots = document.querySelectorAll('.ticker-dot');
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  if (slides[i]) slides[i].classList.add('active');
  if (dots[i]) dots[i].classList.add('active');
  tickerIndex = i;
}

function startTicker() {
  clearInterval(tickerTimer);
  tickerTimer = setInterval(() => {
    tickerIndex = (tickerIndex + 1) % tickerItems.length;
    goToTicker(tickerIndex);
  }, 4000);
}

/* ── SECTION NAVIGATION ───────────────────────────── */
function initNavigation() {
  document.querySelectorAll('[data-section]').forEach(el => {
    el.addEventListener('click', () => {
      const target = el.getAttribute('data-section');
      showSection(target);
    });
  });
}

function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const sec = document.getElementById(name + '-section');
  if (sec) sec.classList.add('active');

  const link = document.querySelector(`.nav-link[data-section="${name}"]`);
  if (link) link.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  /* Close mobile menu */
  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.remove('open');
}

/* ── MOBILE NAV TOGGLE ────────────────────────────── */
function initMobileNav() {
  const btn = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (!btn || !navLinks) return;

  btn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = btn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  // Close menu when any link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
      }
    });
  });
}


/* ── DARK MODE ────────────────────────────────────── */
function initDarkMode() {
  const btn = document.getElementById('darkBtn');
  if (!btn) return;
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.body.classList.add('dark');

  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  });
}

/* ── HERO BACKGROUND SLIDER ───────────────────────── */
const heroImages = [

  "images/p2.jpeg",
  "images/p3.jpeg",
  "images/WhatsApp Image 2026-05-13 at 12.31.33 PM (1).jpg"

];
let heroIndex = 0;

function initHero() {
  const bg = document.getElementById('heroBg');
  if (!bg) return;
  bg.style.backgroundImage = `url('${heroImages[0]}')`;
  setInterval(() => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    bg.style.opacity = 0;
    setTimeout(() => {
      bg.style.backgroundImage = `url('${heroImages[heroIndex]}')`;
      bg.style.opacity = 1;
    }, 600);
  }, 5000);
}

/* ── NOTICES DATA ─────────────────────────────────── */
const noticesData = [
  { date: '10 Jun 2025', tag: 'Exam', tagKn: 'ಪರೀಕ್ಷೆ', title: 'SSLC Supplementary Exam Schedule 2025', titleKn: 'SSLC ಪೂರಕ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ 2025', desc: 'The supplementary examination schedule for SSLC 2025 has been released by KSEEB.', descKn: 'KSEEB ನಿಂದ SSLC 2025 ಪೂರಕ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ ಬಿಡುಗಡೆಯಾಗಿದೆ.' },
  { date: '5 Jun 2025', tag: 'Scholarship', tagKn: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ', title: 'Pre-Matric Scholarship Applications Open', titleKn: 'ಪ್ರಿ-ಮ್ಯಾಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಅರ್ಜಿ ತೆರೆದಿದೆ', desc: 'Eligible SC/ST/OBC students may apply before 30th June 2025.', descKn: 'ಅರ್ಹ SC/ST/OBC ವಿದ್ಯಾರ್ಥಿಗಳು ಜೂನ್ 30, 2025 ರ ಮೊದಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.' },
  { date: '1 Jun 2025', tag: 'General', tagKn: 'ಸಾಮಾನ್ಯ', title: 'Annual Day Programme — 15 August 2025', titleKn: 'ವಾರ್ಷಿಕ ದಿನ ಕಾರ್ಯಕ್ರಮ — 15 ಆಗಸ್ಟ್ 2025', desc: 'All students and parents are invited to the Annual Day & Independence Day celebrations.', descKn: 'ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಪಾಲಕರು ವಾರ್ಷಿಕ ದಿನ ಮತ್ತು ಸ್ವಾತಂತ್ರ್ಯ ದಿನಾಚರಣೆಗೆ ಆಮಂತ್ರಿತರಾಗಿದ್ದಾರೆ.' },
  { date: '20 May 2025', tag: 'Admission', tagKn: 'ಪ್ರವೇಶ', title: 'Admissions Open for 2025-26', titleKn: '2025-26 ಪ್ರವೇಶ ಪ್ರಾರಂಭ', desc: 'Admissions to Class 8 are now open. Contact school office with required documents.', descKn: '8ನೇ ತರಗತಿಗೆ ಪ್ರವೇಶ ಪ್ರಾರಂಭವಾಗಿದೆ. ಅಗತ್ಯ ದಾಖಲೆಗಳೊಂದಿಗೆ ಶಾಲಾ ಕಚೇರಿಗೆ ಸಂಪರ್ಕಿಸಿ.' }
];

function renderNotices() {
  const containers = ['noticesPreviewList', 'noticesFullList'];
  containers.forEach(cid => {
    const el = document.getElementById(cid);
    if (!el) return;
    el.innerHTML = noticesData.map(n => `
      <div class="notice-item">
        <div class="notice-meta">
          <span class="notice-date"><i class="fas fa-calendar-alt"></i> ${n.date}</span>
          <span class="notice-tag" data-tag="${n.tag}" data-tag-kn="${n.tagKn}">${currentLang === 'kn' ? n.tagKn : n.tag}</span>
        </div>
        <h4 class="notice-title" data-en="${n.title}" data-kn="${n.titleKn}">${currentLang === 'kn' ? n.titleKn : n.title}</h4>
        <p class="notice-desc" data-en="${n.desc}" data-kn="${n.descKn}">${currentLang === 'kn' ? n.descKn : n.desc}</p>
        <a href="#" class="notice-link"><i class="fas fa-download"></i> Download</a>
      </div>
    `).join('');
  });
}

/* ── FACULTY DATA ─────────────────────────────────── */
/* TO ADD A PHOTO: replace the photo value with the image path or URL        */
/* Example:  photo: 'images/noorulla.jpg'  or  photo: 'https://...'          */
const facultyData = [
  {
    name: 'Sri. Noorulla',
    subject: 'Headmaster', subjectKn: 'ಮುಖ್ಯೋಪಾಧ್ಯಾಯರು',
    qualification: 'MA, BEd', qualificationKn: 'MA, BEd,',
    icon: 'fa-user-tie',
    photo: ''   /* ← PASTE PHOTO PATH / URL HERE */
  },
  {
    name: 'Smt. Chandrakalla',
    subject: 'Kannada', subjectKn: 'ಕನ್ನಡ',
    qualification: '', qualificationKn: '',
    icon: 'fa-language',
    photo: ''   /* ← PASTE PHOTO PATH / URL HERE */
  },
  {
    name: 'Sri. Sadashiva sarward ',
    subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್',
    qualification: 'MA, BEd', qualificationKn: 'MA, BEd',
    icon: 'fa-pen-nib',
    photo: "sadashiva.jpg"   /* ← PASTE PHOTO PATH / URL HERE */
  },
  {
    name: 'Sri. Manjunath Achar',
    subject: 'Hindi', subjectKn: 'ಹಿಂದಿ',
    qualification: '', qualificationKn: '',
    icon: 'fa-book',
    photo: ''   /* ← PASTE PHOTO PATH / URL HERE */
  },
  {
    name: 'Sri. Vijay Kumar',
    subject: 'Mathematics', subjectKn: 'ಗಣಿತ',
    qualification: 'MSc, MAd', qualificationKn: 'MSc, MAd',
    icon: 'fa-calculator',
    photo: ''   /* ← PASTE PHOTO PATH / URL HERE */
  },
  {
    name: 'Smt. Sunitha V R ',
    subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ',
    qualification: 'MSc, BEd', qualificationKn: 'MSc, BEd',
    icon: 'fa-flask',
    photo: ''   /* ← PASTE PHOTO PATH / URL HERE */
  },
  {
    name: 'Sri. Krishnappa',
    subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ',
    qualification: 'MA, BEd', qualificationKn: 'MA, BEd',
    icon: 'fa-globe',
    photo: ''   /* ← PASTE PHOTO PATH / URL HERE */
  },
  {
    name: 'Sri. Mohamdh Azarh ullah.K',
    subject: 'DPED',
    qualification: '', qualificationKn: '',
    icon: 'fa-globe',
    photo: ''   /* ← PASTE PHOTO PATH / URL HERE */
  },

];


function renderFaculty() {
  const el = document.getElementById('facultyGrid');
  if (!el) return;
  const subjectLabel = currentLang === 'kn' ? 'ವಿಷಯ' : 'Subject';
  const idLabel = currentLang === 'kn' ? 'ಐಡಿ' : 'ID';
  const qualificationLabel = currentLang === 'kn' ? 'ಅರ್ಹತೆ' : 'Qualification';
  const sloganText = currentLang === 'kn'
    ? 'ಜ್ಞಾನವೇ ಬಲ — ವಿದ್ಯೆಯೇ ಸೇವೆ'
    : 'Knowledge is Power — Education is Service';

  el.innerHTML = facultyData.map((f, i) => {
    const idNo = String(i + 1).padStart(3, '0');
    const subject = currentLang === 'kn' ? f.subjectKn : f.subject;
    const qualification = currentLang === 'kn' ? f.qualificationKn : f.qualification;
    /* Photo: show <img> if photo path set, else show icon */
    const photoHTML = f.photo
      ? `<img src="${f.photo}" alt="${f.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
      : `<i class="fas ${f.icon}"></i>`;
    return `
    <div class="faculty-card">
      <div class="faculty-card-top">
        <div class="id-school-bar">
          <div class="logo-circle"><i class="fas fa-school" style="font-size:0.6rem;"></i></div>
          <div class="id-school-name">GHSS Gangonahalli</div>
        </div>
        <div class="id-card-label"><span>IDENTITY CARD</span></div>
        <div class="id-photo-wrap">
          <div class="id-photo">${photoHTML}</div>
        </div>
        <div class="id-name-section">
          <div class="id-name">${f.name}</div>
          <div class="id-role">${subject}</div>
        </div>
      </div>
      <div class="id-body">
        <div class="id-info-row">
          <span class="id-info-label">${idLabel} No</span>
          <span class="id-info-colon">:</span>
          <span class="id-info-value">#GHSS-${idNo}</span>
        </div>
        <div class="id-info-row">
          <span class="id-info-label">${subjectLabel}</span>
          <span class="id-info-colon">:</span>
          <span class="id-info-value">${subject}</span>
        </div>
        <div class="id-info-row">
          <span class="id-info-label">${qualificationLabel}</span>
          <span class="id-info-colon">:</span>
          <span class="id-info-value">${qualification}</span>
        </div>
      </div>
      <div class="id-slogan">${sloganText}</div>
    </div>`;
  }).join('');
}

/* ══════════════════════════════════════════════════════════════════════════
   STUDY MATERIALS DATA
   ─────────────────────────────────────────────────────────────────────────
   HOW TO ADD A DOWNLOAD LINK:
     In each subject entry, fill in the URL fields:
       book1Url   ← direct download / Google Drive / Dropbox link for Book Part 1
       book2Url   ← link for Book Part 2
       qp1Url     ← link for Question Paper (Previous Year)
       qp2Url     ← link for Question Paper (Model / Practice)
     Leave as '' if the file is not yet available — the button shows "Coming Soon".
   EXAMPLE:
       book1Url: 'https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing',
   ══════════════════════════════════════════════════════════════════════════ */

const studyData = {
  '8': [
    {
      subject: 'Kannada', subjectKn: 'ಕನ್ನಡ',
      icon: 'fa-language', color: '#e65c00',
      book1Url: '',  /* ← Part 1 PDF link */
      book2Url: '',  /* ← Part 2 PDF link */
      qp1Url: '',  /* ← Previous Year QP link */
      qp2Url: ''   /* ← Model Paper link */
    },
    {
      subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್',
      icon: 'fa-pen-nib', color: '#0a4a8c',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Hindi', subjectKn: 'ಹಿಂದಿ',
      icon: 'fa-book', color: '#b5451b',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Mathematics', subjectKn: 'ಗಣಿತ',
      icon: 'fa-calculator', color: '#003366',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ',
      icon: 'fa-flask', color: '#006633',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ',
      icon: 'fa-globe', color: '#5a3e9b',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Physical Education', subjectKn: 'ದೈಹಿಕ ಶಿಕ್ಷಣ',
      icon: 'fa-running', color: '#c4001a',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    }
  ],
  '9': [
    {
      subject: 'Kannada', subjectKn: 'ಕನ್ನಡ',
      icon: 'fa-language', color: '#e65c00',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್',
      icon: 'fa-pen-nib', color: '#0a4a8c',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Hindi', subjectKn: 'ಹಿಂದಿ',
      icon: 'fa-book', color: '#b5451b',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Mathematics', subjectKn: 'ಗಣಿತ',
      icon: 'fa-calculator', color: '#003366',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ',
      icon: 'fa-flask', color: '#006633',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ',
      icon: 'fa-globe', color: '#5a3e9b',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Physical Education', subjectKn: 'ದೈಹಿಕ ಶಿಕ್ಷಣ',
      icon: 'fa-running', color: '#c4001a',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    }
  ],
  '10': [
    {
      subject: 'Kannada', subjectKn: 'ಕನ್ನಡ',
      icon: 'fa-language', color: '#e65c00',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್',
      icon: 'fa-pen-nib', color: '#0a4a8c',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Hindi', subjectKn: 'ಹಿಂದಿ',
      icon: 'fa-book', color: '#b5451b',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Mathematics', subjectKn: 'ಗಣಿತ',
      icon: 'fa-calculator', color: '#003366',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ',
      icon: 'fa-flask', color: '#006633',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ',
      icon: 'fa-globe', color: '#5a3e9b',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    },
    {
      subject: 'Physical Education', subjectKn: 'ದೈಹಿಕ ಶಿಕ್ಷಣ',
      icon: 'fa-running', color: '#c4001a',
      book1Url: '', book2Url: '', qp1Url: '', qp2Url: ''
    }
  ]
};

function renderStudy() {
  const el = document.getElementById('studyGrid');
  if (!el) return;

  const classLabel = currentLang === 'kn' ? 'ತರಗತಿ' : 'Class';
  const bookLabel = currentLang === 'kn' ? 'ಪಠ್ಯಪುಸ್ತಕ' : 'Textbook';
  const part1Label = currentLang === 'kn' ? 'ಭಾಗ ೧' : 'Part 1';
  const part2Label = currentLang === 'kn' ? 'ಭಾಗ ೨' : 'Part 2';
  const qpLabel = currentLang === 'kn' ? 'ಪ್ರಶ್ನೆ ಪತ್ರಿಕೆ' : 'Question Papers';
  const prevLabel = currentLang === 'kn' ? 'ಹಿಂದಿನ ವರ್ಷ' : 'Previous Year';
  const modelLabel = currentLang === 'kn' ? 'ಮಾದರಿ ಪತ್ರಿಕೆ' : 'Model Paper';
  const dlLabel = currentLang === 'kn' ? 'ಡೌನ್‌ಲೋಡ್' : 'Download';
  const soonLabel = currentLang === 'kn' ? 'ಶೀಘ್ರದಲ್ಲೇ' : 'Coming Soon';

  function dlBtn(url, text) {
    if (url) {
      return `<a href="${url}" target="_blank" rel="noopener" class="sdl-btn sdl-btn-active">
        <i class="fas fa-download"></i><span>${dlLabel}</span>
      </a>`;
    }
    return `<span class="sdl-btn sdl-btn-soon">
      <i class="fas fa-clock"></i><span>${soonLabel}</span>
    </span>`;
  }

  el.innerHTML = ['10', '9', '8'].map(cls => {
    const subjects = studyData[cls];
    return `
    <div class="smc-block" id="smc-class-${cls}">
      <div class="smc-class-header">
        <div class="smc-class-title">
          <div class="smc-class-badge">
            <i class="fas fa-graduation-cap"></i>
            <span>${classLabel} ${cls}</span>
          </div>
          <span class="smc-subject-count">${subjects.length} ${currentLang === 'kn' ? 'ವಿಷಯಗಳು' : 'Subjects'}</span>
        </div>
      </div>
      <div class="smc-subjects-list">
        ${subjects.map((s, si) => {
      const name = currentLang === 'kn' ? s.subjectKn : s.subject;
      return `
          <div class="smc-subject-row" style="--si:${si}">
            <div class="smc-subject-label" style="--subj-color:${s.color}">
              <div class="smc-icon" style="background:${s.color}20;color:${s.color}">
                <i class="fas ${s.icon}"></i>
              </div>
              <span class="smc-subj-name">${name}</span>
            </div>
            <div class="smc-downloads">

              <div class="smc-group">
                <div class="smc-group-label">
                  <i class="fas fa-book-open"></i> ${bookLabel}
                </div>
                <div class="smc-btns-row">
                  <div class="smc-dl-item">
                    <span class="smc-dl-tag smc-tag-book">${part1Label}</span>
                    ${dlBtn(s.book1Url, dlLabel)}
                  </div>
                  <div class="smc-dl-item">
                    <span class="smc-dl-tag smc-tag-book">${part2Label}</span>
                    ${dlBtn(s.book2Url, dlLabel)}
                  </div>
                </div>
              </div>

              <div class="smc-divider"></div>

              <div class="smc-group">
                <div class="smc-group-label">
                  <i class="fas fa-file-alt"></i> ${qpLabel}
                </div>
                <div class="smc-btns-row">
                  <div class="smc-dl-item">
                    <span class="smc-dl-tag smc-tag-qp">${prevLabel}</span>
                    ${dlBtn(s.qp1Url, dlLabel)}
                  </div>
                  <div class="smc-dl-item">
                    <span class="smc-dl-tag smc-tag-qp">${modelLabel}</span>
                    ${dlBtn(s.qp2Url, dlLabel)}
                  </div>
                </div>
              </div>

            </div>
          </div>`;
    }).join('')}
      </div>
    </div>`;
  }).join('');
}

/* ── GALLERY DATA ─────────────────────────────────── */
const galleryData = [
  { src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80', caption: 'School Building', captionKn: 'ಶಾಲಾ ಕಟ್ಟಡ' },
  { src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80', caption: 'Library', captionKn: 'ಗ್ರಂಥಾಲಯ' },
  { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80', caption: 'Classroom', captionKn: 'ತರಗತಿ ಕೊಠಡಿ' },
  { src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80', caption: 'Sports Day', captionKn: 'ಕ್ರೀಡಾ ದಿನ' },
  { src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80', caption: 'Annual Day', captionKn: 'ವಾರ್ಷಿಕ ದಿನ' },
  { src: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80', caption: 'Science Exhibition', captionKn: 'ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ' }
];

function renderGallery() {
  const el = document.getElementById('galleryGrid');
  if (!el) return;
  el.innerHTML = galleryData.map(g => `
    <div class="gallery-item">
      <img src="${g.src}" alt="${currentLang === 'kn' ? g.captionKn : g.caption}" loading="lazy">
      <div class="gallery-caption">${currentLang === 'kn' ? g.captionKn : g.caption}</div>
    </div>
  `).join('');
}

/* ── RE-RENDER DYNAMIC SECTIONS ON LANG CHANGE ────── */
function rerenderDynamic() {
  renderNotices();
  renderFaculty();
  renderStudy();
  renderGallery();
}

/* ── OVERRIDE applyTranslations to also re-render ─── */
const _origApply = applyTranslations;
// We patch it below in init

/* ── INIT ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  /* Build static renders */
  buildTicker();
  startTicker();
  renderNotices();
  renderFaculty();
  renderStudy();
  renderGallery();
  initHero();
  initNavigation();
  initMobileNav();
  initDarkMode();

  /* Language toggle */
  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'kn' : 'en';
      applyTranslations(currentLang);
      rerenderDynamic();
    });
  }
});
function showStudy(id, btn) {

  // hide all sections
  document.querySelectorAll('.study-content')
    .forEach(section => {
      section.style.display = 'none';
    });

  // show selected section
  document.getElementById(id).style.display = 'block';

  // remove active class
  document.querySelectorAll('.class-tab')
    .forEach(tab => {
      tab.classList.remove('active');
    });

  // add active class
  btn.classList.add('active');
}
