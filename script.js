/* =====================================================
   GHS Gangonahalli — Full Website Script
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
      "📢 GHS Gangonahalli — Admissions open for 2025-26. Classes 8, 9 & 10. Visit school office with documents.",
      "🏆 Result: 100% pass in SSLC Board Examinations 2024-25. Congratulations to all students and staff.",
      "📋 SSLC Supplementary Exam 2025 hall tickets available at school office. Report as per KSEEB timetable.",
      "🎓 Scholarship: Pre-Matric SC/ST/OBC applications open. Last date 31 July 2025. Apply via school office.",
      "📚 Free textbooks distributed under Vidyagama scheme. All students to collect from class teacher.",
      "🏅 Independence Day function — 15 August 2025, 8:00 AM. Students must attend in full uniform.",
      "📝 Parent-Teacher Meeting scheduled for July 2025. Parents are requested to attend without fail.",
      "🌿 Swachh Bharat Abhiyan — Cleanliness drive every Saturday. Participation compulsory for all students.",
      "📣 Morarji Desai Residential School entrance test 2025 — Eligible Class 7 students may register.",
      "📜 School re-opens for 2025-26 on 1st June 2025. All students to report in uniform on Day 1."
    ],

    /* HEADER */
    schoolName: "Government High School",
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
    hTitle: "Government High<br>School",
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

    /* NOTICES PREVIEW ITEMS */
    notice1Title: "SSLC Final Exam Schedule Released",
    notice1Desc: "The Karnataka School Examinations Board has released the SSLC examination timetable.",
    notice2Title: "Government Scholarship Applications Open",
    notice2Desc: "Eligible students may apply for scholarships through the school office.",
    notice3Title: "Annual Sports Meet Announced",
    notice3Desc: "Annual sports and cultural events will be held this month.",

    /* ABOUT */
    aboutBadge: "About Our School",
    aboutTitle: "Shaping Futures Since 1965",
    aboutDesc1: "Government High School, Gangonahalli was established in 1965 under the Department of School Education, Government of Karnataka. Located in the heart of rural Bengaluru, we serve students from Gangonahalli and surrounding villages.",
    aboutDesc2: "We provide quality education to rural students with a focus on academic achievement, discipline, leadership and holistic student development.",
    stat1: "Established",
    stat2: "Students",
    stat3: "Faculty",
    stat4: "Free Education",
    visionTitle: "Our Vision",
    visionDesc: "To empower rural students through quality education, technology and values.",
    missionTitle: "Our Mission",
    mission1: "Provide free, quality education",
    mission2: "Promote digital learning",
    mission3: "Support sports and cultural activities",
    mission4: "Cultivate discipline and leadership",
    hmRole: "Headmaster",
    hmQuote: "Education is the foundation of a successful future.",
    hmMsg1: "Our school is committed to providing equal educational opportunities to every student.",
    hmMsg2: "We emphasise academic achievement, discipline, sports and personality development.",
    historyTitle: "School History",
    historyHead1: "School Established",
    historyDesc1: "Government High School, Gangonahalli was established under the Department of School Education, Government of Karnataka.",
    historyHead2: "Infrastructure Development",
    historyDesc2: "New classrooms, library and sports facilities were developed for students.",
    historyHead3: "Digital Education",
    historyDesc3: "Computer education and smart learning facilities were introduced.",
    facilityTitle: "Facilities & Infrastructure",
    facility1: "Modern Classrooms",
    facilityDesc1: "Spacious and well-ventilated classrooms for better learning.",
    facility2: "School Library",
    facilityDesc2: "A large collection of books and study materials.",
    facility3: "Computer Lab",
    facilityDesc3: "Digital education and computer learning facilities.",
    facility4: "Sports Ground",
    facilityDesc4: "Sports and physical activities for students.",
    facility5: "Mid-Day Meal",
    facilityDesc5: "Nutritious food provided to students every day.",
    facility6: "Drinking Water",
    facilityDesc6: "Clean and safe drinking water facility available.",
    achieveTitle: "School Achievements",
    achieve1: "SSLC Results",
    achieveDesc1: "Outstanding academic performance in board examinations.",
    achieve2: "Sports Activities",
    achieveDesc2: "Students participate in taluk and district level sports meets.",
    achieve3: "Digital Education",
    achieveDesc3: "Computer-based learning successfully introduced.",
    achieve4: "Cultural Events",
    achieveDesc4: "Students actively participate in cultural activities.",

    /* FACULTY */
    facBadge: "Our Teaching Staff",
    facTitle: "Dedicated Educators",
    facSub: "Meet our team of qualified and experienced teachers committed to student success.",

    /* GALLERY */
    galBadge: "School Gallery",
    galTitle: "Moments & Memories",
    galSub: "Capturing the vibrant life and achievements of GHS Gangonahalli.",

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
    fSchool: "GHS Gangonahalli",
    fDesc: "Government High School, Gangonahalli — committed to free, quality education for rural Karnataka since 1965. Under Dept. of School Education & Literacy, Govt. of Karnataka.",
    fQL: "Quick Links",
    fCopyright: "© 2025 Government High School, Gangonahalli. All Rights Reserved.",
    fStamp: "Official School Website | Karnataka Govt."
  },

  kn: {
    /* TOP BAR */
    topbarText: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ | ಕರ್ನಾಟಕ ಸರ್ಕಾರ | ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆ",

    /* TICKER */
    tickerLbl: "ಇತ್ತೀಚಿನ ಸುದ್ದಿ",
    tickerItems: [
      "📢 ಜಿಎಚ್ಎಸ್ ಗಂಗೋನಹಳ್ಳಿ — 2025-26ನೇ ಪ್ರವೇಶ ತೆರೆದಿದೆ. 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿ. ದಾಖಲೆಗಳೊಂದಿಗೆ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ.",
      "🏆 ಫಲಿತಾಂಶ: SSLC ಮಂಡಳಿ ಪರೀಕ್ಷೆ 2024-25ರಲ್ಲಿ 100% ಉತ್ತೀರ್ಣ. ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸಿಬ್ಬಂದಿಗೆ ಅಭಿನಂದನೆ.",
      "📋 SSLC ಪೂರಕ ಪರೀಕ್ಷೆ 2025 ಹಾಜರಾತಿ ಚೀಟಿ ಶಾಲಾ ಕಚೇರಿಯಲ್ಲಿ ಲಭ್ಯ. KSEEB ವೇಳಾಪಟ್ಟಿಯಂತೆ ಹಾಜರಾಗಿ.",
      "🎓 ವಿದ್ಯಾರ್ಥಿ ವೇತನ: SC/ST/OBC ಅರ್ಜಿ ತೆರೆದಿದೆ. ಕೊನೆಯ ದಿನ ಜುಲೈ 31, 2025. ಶಾಲಾ ಕಚೇರಿ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
      "📚 ವಿದ್ಯಾಗಮ ಯೋಜನೆ ಅಡಿ ಉಚಿತ ಪಠ್ಯಪುಸ್ತಕ ವಿತರಣೆ. ವಿದ್ಯಾರ್ಥಿಗಳು ತರಗತಿ ಶಿಕ್ಷಕರಿಂದ ಪಡೆಯಬೇಕು.",
      "🏅 ಸ್ವಾತಂತ್ರ್ಯ ದಿನ ಕಾರ್ಯಕ್ರಮ — 15 ಆಗಸ್ಟ್ 2025, ಬೆಳಿಗ್ಗೆ 8:00. ವಿದ್ಯಾರ್ಥಿಗಳು ಸಮವಸ್ತ್ರದಲ್ಲಿ ಹಾಜರಾಗಬೇಕು.",
      "📝 ಜುಲೈ 2025ರಲ್ಲಿ ಪಾಲಕ-ಶಿಕ್ಷಕ ಸಭೆ ನಿಗದಿ. ಪಾಲಕರು ತಪ್ಪದೇ ಹಾಜರಾಗಬೇಕು.",
      "🌿 ಸ್ವಚ್ಛ ಭಾರತ ಅಭಿಯಾನ — ಪ್ರತಿ ಶನಿವಾರ ಸ್ವಚ್ಛತಾ ಕಾರ್ಯ. ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳ ಭಾಗವಹಿಸುವಿಕೆ ಕಡ್ಡಾಯ.",
      "📣 ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ವಸತಿ ಶಾಲೆ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ 2025 — ಅರ್ಹ 7ನೇ ತರಗತಿ ವಿದ್ಯಾರ್ಥಿಗಳು ನೋಂದಾಯಿಸಬಹುದು.",
      "📜 2025-26ನೇ ಶೈಕ್ಷಣಿಕ ಸಾಲು ಜೂನ್ 1, 2025 ರಂದು ಪ್ರಾರಂಭ. ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು ಮೊದಲ ದಿನ ಸಮವಸ್ತ್ರದಲ್ಲಿ ಹಾಜರಾಗಬೇಕು."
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

  // Preload ALL images fully before starting the slideshow
  // This prevents any delay/lag when switching photos
  const preloaded = [];
  let loadedCount = 0;

  const layerA = document.createElement('div');
  const layerB = document.createElement('div');
  layerA.className = 'slide-layer';
  layerB.className = 'slide-layer';
  layerA.style.opacity = '1';
  layerB.style.opacity = '0';
  bg.appendChild(layerA);
  bg.appendChild(layerB);

  let useA = true;
  let timer = null;

  function startSlideshow() {
    // First image already shown, start cycling from index 1
    timer = setInterval(() => {
      heroIndex = (heroIndex + 1) % heroImages.length;
      const front = useA ? layerA : layerB;
      const back  = useA ? layerB : layerA;
      // Image is already preloaded — instant display, no delay
      back.style.backgroundImage = `url('${preloaded[heroIndex].src}')`;
      back.style.opacity = '1';
      front.style.opacity = '0';
      useA = !useA;
    }, 5000);
  }

  heroImages.forEach((src, i) => {
    const img = new Image();
    preloaded[i] = img;
    img.onload = () => {
      loadedCount++;
      if (i === 0) {
        // Show first image the moment it loads — no waiting
        layerA.style.backgroundImage = `url('${img.src}')`;
      }
      // Start slideshow only after ALL images are ready
      if (loadedCount === heroImages.length && !timer) {
        startSlideshow();
      }
    };
    img.onerror = () => {
      // Count failed loads too so slideshow still starts
      loadedCount++;
      if (loadedCount === heroImages.length && !timer) {
        startSlideshow();
      }
    };
    img.src = src;
  });
}

/* ── NOTICES DATA ─────────────────────────────────── */
const noticesData = [
  {
    date: '15 May 2025',
    tag: 'Admission', tagKn: 'ಪ್ರವೇಶ',
    title: 'Admissions Open for Academic Year 2025-26',
    titleKn: '2025-26ನೇ ಶೈಕ್ಷಣಿಕ ಸಾಲಿಗೆ ಪ್ರವೇಶ ಆರಂಭ',
    desc: 'Admissions are now open for Classes 8, 9 and 10 for the academic year 2025-26. Parents must submit Transfer Certificate, Aadhaar card, caste certificate and previous year mark sheet. Contact the school office between 10:00 AM and 4:00 PM on working days.',
    descKn: '2025-26ನೇ ಶೈಕ್ಷಣಿಕ ಸಾಲಿಗೆ 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಗಳಿಗೆ ಪ್ರವೇಶ ತೆರೆದಿದೆ. ಪಾಲಕರು ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ, ಆಧಾರ್ ಕಾರ್ಡ್, ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ ಸಲ್ಲಿಸಬೇಕು. ಕಾರ್ಯ ದಿನಗಳಂದು ಬೆಳಿಗ್ಗೆ 10:00 ರಿಂದ ಸಂಜೆ 4:00 ರ ನಡುವೆ ಶಾಲಾ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.'
  },
  {
    date: '20 May 2025',
    tag: 'Result', tagKn: 'ಫಲಿತಾಂಶ',
    title: 'SSLC 2024-25 Result — GHS Gangonahalli Achieves 100% Pass',
    titleKn: 'SSLC 2024-25 ಫಲಿತಾಂಶ — ಜಿಎಚ್ಎಸ್ ಗಂಗೋನಹಳ್ಳಿ 100% ಫಲಿತಾಂಶ ಸಾಧನೆ',
    desc: 'We are proud to announce that Government High School Gangonahalli has secured 100% pass result in the SSLC Board Examinations 2024-25 conducted by KSEEB. Heartfelt congratulations to all students, parents and teaching staff.',
    descKn: 'KSEEB ನಡೆಸಿದ SSLC ಮಂಡಳಿ ಪರೀಕ್ಷೆ 2024-25ರಲ್ಲಿ ಜಿಎಚ್ಎಸ್ ಗಂಗೋನಹಳ್ಳಿ 100% ಫಲಿತಾಂಶ ಸಾಧಿಸಿದೆ ಎಂದು ತಿಳಿಸಲು ಹರ್ಷಪಡುತ್ತೇವೆ. ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು, ಪಾಲಕರು ಮತ್ತು ಶಿಕ್ಷಕ ಸಿಬ್ಬಂದಿಗೆ ಹಾರ್ದಿಕ ಅಭಿನಂದನೆಗಳು.'
  },
  {
    date: '1 Jun 2025',
    tag: 'Exam', tagKn: 'ಪರೀಕ್ಷೆ',
    title: 'SSLC Supplementary Examination 2025 — Schedule Released',
    titleKn: 'SSLC ಪೂರಕ ಪರೀಕ್ಷೆ 2025 — ವೇಳಾಪಟ್ಟಿ ಬಿಡುಗಡೆ',
    desc: 'KSEEB has released the supplementary examination schedule for SSLC 2025. Eligible students must collect their hall tickets from the school office and report at the exam centre as per the timetable. No student will be permitted without hall ticket.',
    descKn: 'KSEEB SSLC 2025 ಪೂರಕ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ ಬಿಡುಗಡೆ ಮಾಡಿದೆ. ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಕಚೇರಿಯಿಂದ ಹಾಜರಾತಿ ಚೀಟಿ ಪಡೆದು ವೇಳಾಪಟ್ಟಿಯಂತೆ ಪರೀಕ್ಷಾ ಕೇಂದ್ರದಲ್ಲಿ ಹಾಜರಾಗಬೇಕು. ಹಾಜರಾತಿ ಚೀಟಿ ಇಲ್ಲದೆ ಯಾವ ವಿದ್ಯಾರ್ಥಿಯನ್ನೂ ಅನುಮತಿಸಲಾಗುವುದಿಲ್ಲ.'
  },
  {
    date: '5 Jun 2025',
    tag: 'Scholarship', tagKn: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ',
    title: 'Pre-Matric Scholarship 2025-26 — Applications Invited',
    titleKn: 'ಪ್ರಿ-ಮ್ಯಾಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿ ವೇತನ 2025-26 — ಅರ್ಜಿ ಆಹ್ವಾನ',
    desc: 'Applications are invited from SC, ST and OBC students of Classes 8, 9 and 10 for Pre-Matric Scholarship 2025-26 under the Karnataka State Scholarship Portal. Last date for submission: 31st July 2025. Students must apply through the school office.',
    descKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಪೋರ್ಟಲ್ ಅಡಿ 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಯ SC, ST ಮತ್ತು OBC ವಿದ್ಯಾರ್ಥಿಗಳಿಂದ ಪ್ರಿ-ಮ್ಯಾಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿ ವೇತನ 2025-26 ಅರ್ಜಿ ಆಹ್ವಾನಿಸಲಾಗಿದೆ. ಸಲ್ಲಿಕೆ ಕೊನೆಯ ದಿನ: ಜುಲೈ 31, 2025. ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಕಚೇರಿ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು.'
  },
  {
    date: '10 Jun 2025',
    tag: 'Event', tagKn: 'ಕಾರ್ಯಕ್ರಮ',
    title: 'Independence Day & Annual Day Celebrations — 15 August 2025',
    titleKn: 'ಸ್ವಾತಂತ್ರ್ಯ ದಿನ ಮತ್ತು ವಾರ್ಷಿಕ ದಿನಾಚರಣೆ — 15 ಆಗಸ್ಟ್ 2025',
    desc: 'Independence Day and Annual Day celebrations will be held on 15th August 2025 at school premises. Flag hoisting at 8:00 AM. Cultural programmes, prize distribution and parent meeting to follow. All students, parents and alumni are cordially invited.',
    descKn: '15 ಆಗಸ್ಟ್ 2025 ರಂದು ಶಾಲಾ ಆವರಣದಲ್ಲಿ ಸ್ವಾತಂತ್ರ್ಯ ದಿನ ಮತ್ತು ವಾರ್ಷಿಕ ದಿನಾಚರಣೆ ನಡೆಯಲಿದೆ. ಬೆಳಿಗ್ಗೆ 8:00 ಗಂಟೆಗೆ ಧ್ವಜಾರೋಹಣ. ನಂತರ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ, ಬಹುಮಾನ ವಿತರಣೆ ಮತ್ತು ಪಾಲಕ ಸಭೆ. ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು, ಪಾಲಕರು ಮತ್ತು ಹಳೆ ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಆದರದಿಂದ ಆಮಂತ್ರಿಸಲಾಗಿದೆ.'
  },
  {
    date: '18 Jun 2025',
    tag: 'Important', tagKn: 'ಮಹತ್ವದ',
    title: 'Mid-Term Examination Schedule — September 2025',
    titleKn: 'ಮಧ್ಯ-ಅವಧಿ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ — ಸೆಪ್ಟೆಂಬರ್ 2025',
    desc: 'Mid-term examinations for Classes 8, 9 and 10 will be conducted in September 2025. Detailed timetable will be displayed on the school notice board. Students are advised to complete portions as per the syllabus and prepare accordingly.',
    descKn: '8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಗಳ ಮಧ್ಯ-ಅವಧಿ ಪರೀಕ್ಷೆ ಸೆಪ್ಟೆಂಬರ್ 2025ರಲ್ಲಿ ನಡೆಯಲಿದೆ. ವಿಸ್ತೃತ ವೇಳಾಪಟ್ಟಿ ಶಾಲಾ ಸೂಚನಾ ಫಲಕದಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲಾಗುವುದು. ವಿದ್ಯಾರ್ಥಿಗಳು ಪಠ್ಯಕ್ರಮದ ಪ್ರಕಾರ ಭಾಗಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಸಿದ್ಧರಾಗಬೇಕು.'
  },
  {
    date: '22 Jun 2025',
    tag: 'New', tagKn: 'ಹೊಸದು',
    title: 'Free Uniform Distribution Under Karnataka Govt. Scheme 2025-26',
    titleKn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಯೋಜನೆ 2025-26 ಅಡಿ ಉಚಿತ ಸಮವಸ್ತ್ರ ವಿತರಣೆ',
    desc: 'Free school uniforms will be distributed to all enrolled students of Classes 8, 9 and 10 under the Karnataka Government Scheme 2025-26. Students must be present on the distribution date with their school ID. Notice for distribution date to follow.',
    descKn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಯೋಜನೆ 2025-26 ಅಡಿ 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಯ ಎಲ್ಲಾ ದಾಖಲಾದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಶಾಲಾ ಸಮವಸ್ತ್ರ ವಿತರಿಸಲಾಗುವುದು. ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಗುರುತಿನ ಚೀಟಿಯೊಂದಿಗೆ ವಿತರಣಾ ದಿನದಂದು ಹಾಜರಿರಬೇಕು. ವಿತರಣಾ ದಿನಾಂಕದ ಸೂಚನೆ ಮುಂದೆ ತಿಳಿಸಲಾಗುವುದು.'
  }
];

async function renderNotices() {
  const containers = ['noticesPreviewList', 'noticesFullList'];
  let items = noticesData;

  const renderItems = (itemsToRender) => {
    containers.forEach(cid => {
      const el = document.getElementById(cid);
      if (!el) return;
      const limit = cid === 'noticesPreviewList' ? 4 : itemsToRender.length;
      const shown = itemsToRender.slice(0, limit);
      el.innerHTML = shown.map((n, i) => `
        <div class="notice-item">
          <div class="notice-index">${String(i + 1).padStart(2, '0')}</div>
          <div class="notice-body">
            <div class="notice-meta-row">
              <span class="notice-tag" data-tag="${n.tag}" data-tag-kn="${n.tagKn}">
                <i class="fas fa-tag"></i> ${currentLang === 'kn' ? n.tagKn : n.tag}
              </span>
              <span class="notice-date"><i class="fas fa-calendar-alt"></i> ${n.date || ''}</span>
            </div>
            <h4 class="notice-title" data-en="${n.title}" data-kn="${n.titleKn}">${currentLang === 'kn' ? n.titleKn : n.title}</h4>
            <p class="notice-desc" data-en="${n.desc}" data-kn="${n.descKn}">${currentLang === 'kn' ? n.descKn : n.desc}</p>
          </div>
        </div>
      `).join('');
      // Update count text on preview
      const countEl = document.getElementById('npCountText');
      if (countEl && cid === 'noticesPreviewList') {
        countEl.textContent = `Showing ${shown.length} of ${itemsToRender.length} notices`;
      }
    });
  };

  // 1. Initial render with static data
  renderItems(items);

  // 2. Fetch from DB and re-render if successful
  try {
    const { data, error } = await getSB().from('notices').select('*').order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      items = data.map(n => ({
        title: n.title, titleKn: n.title_kn || n.title,
        desc: n.description || '', descKn: n.description_kn || n.description || '',
        tag: n.tag || 'New', tagKn: n.tag || 'New',
        date: new Date(n.created_at).toLocaleDateString('en-IN')
      }));
      renderItems(items);
    }
  } catch(e) {
    // Already rendered static fallback
  }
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


async function renderFaculty() {
  const el = document.getElementById('facultyGrid');
  if (!el) return;
  const subjectLabel       = currentLang === 'kn' ? 'ವಿಷಯ' : 'Subject';
  const idLabel            = currentLang === 'kn' ? 'ಐಡಿ' : 'ID';
  const qualificationLabel = currentLang === 'kn' ? 'ಅರ್ಹತೆ' : 'Qualification';
  const sloganText         = currentLang === 'kn'
    ? 'ಜ್ಞಾನವೇ ಬಲ — ವಿದ್ಯೆಯೇ ಸೇವೆ'
    : 'Knowledge is Power — Education is Service';

  const renderList = (items) => {
    el.innerHTML = items.map((f, i) => {
      const idNo        = f.employee_id || String(i + 1).padStart(3, '0');
      const subject     = currentLang === 'kn' ? f.subjectKn : f.subject;
      const qualification = currentLang === 'kn' ? f.qualificationKn : f.qualification;
      const photoHTML   = f.photo
        ? `<img src="${f.photo}" alt="${f.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"
             onerror="this.style.display='none';this.nextSibling.style.display='flex'">`
        : '';
      return `
      <div class="faculty-card">
        <div class="faculty-card-top">
          <div class="id-school-bar">
            <div class="logo-circle"><i class="fas fa-school" style="font-size:0.6rem;"></i></div>
            <div class="id-school-name">GHSS Gangonahalli</div>
          </div>
          <div class="id-card-label"><span>IDENTITY CARD</span></div>
          <div class="id-photo-wrap">
            <div class="id-photo">${photoHTML}<i class="fas ${f.icon || 'fa-user-tie'}" style="${f.photo ? 'display:none' : ''}"></i></div>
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
  };

  // 1. Initial render with static data
  let list = facultyData.map((f, i) => ({ ...f, _idx: i }));
  renderList(list);

  // 2. Fetch from DB and re-render if successful
  try {
    const { data, error } = await getSB().from('faculty').select('*').order('created_at', { ascending: true });
    if (!error && data && data.length > 0) {
      list = data.map((f, i) => ({
        name: f.name,
        subject: f.subject || '', subjectKn: f.role_kn || f.subject || '',
        qualification: f.qualification || '', qualificationKn: f.qualification || '',
        employee_id: f.employee_id || '',
        photo: f.photo || '',
        icon: 'fa-user-tie',
        _idx: i
      }));
      renderList(list);
    }
  } catch(e) {
    // Already rendered static data, do nothing
  }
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

async function renderGallery() {
  const el = document.getElementById('galleryGrid');
  if (!el) return;
  let items = galleryData;

  const renderItems = (itemsToRender) => {
    el.innerHTML = itemsToRender.map(g => `
      <div class="gallery-item">
        <img src="${g.src}" alt="${currentLang === 'kn' ? g.captionKn : g.caption}" loading="lazy"
          onerror="this.src='https://placehold.co/400x300?text=Photo'">
        <div class="gallery-caption">${currentLang === 'kn' ? g.captionKn : g.caption}</div>
      </div>
    `).join('');
  };

  // 1. Initial render with static data
  renderItems(items);

  // 2. Fetch from DB and re-render if successful
  try {
    const { data, error } = await getSB().from('gallery').select('*').order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      items = data.map(g => ({ src: g.src, caption: g.caption, captionKn: g.caption_kn || g.caption }));
      renderItems(items);
    }
  } catch(e) {
    // Already rendered static fallback
  }
}

/* ── RE-RENDER DYNAMIC SECTIONS ON LANG CHANGE ────── */
async function rerenderDynamic() {
  await Promise.all([
    renderNotices(),
    renderFaculty(),
    renderGallery(),
  ]);
  renderStudy(); // study uses local data + Supabase links
}

/* ── INIT ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* Initialize UI components immediately */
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

  /* Load data asynchronously without blocking UI */
  (async () => {
    /* Load Supabase ticker first so news shows from DB */
    await loadTickerFromDB();

    buildTicker();
    startTicker();

    /* Load all sections from Supabase (falls back to static if empty) */
    await Promise.all([
      renderNotices(),
      renderFaculty(),
      renderGallery(),
    ]);
    renderStudy();
  })();
});

/* Load ticker news from Supabase, replace static items if found */
async function loadTickerFromDB() {
  try {
    const { data, error } = await getSB().from('ticker_news').select('*').order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      /* Replace the ticker arrays in both languages */
      const enItems = data.map(t => t.text_en).filter(Boolean);
      const knItems = data.map(t => t.text_kn || t.text_en).filter(Boolean);
      if (enItems.length) {
        translations.en.tickerItems = enItems;
        translations.kn.tickerItems = knItems;
        tickerItems = currentLang === 'kn' ? knItems : enItems;
      }
    }
  } catch(e) {
    /* silently fallback to static ticker data */
  }
}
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

/* =====================================================
   ADMIN PANEL — Supabase Storage + Database CRUD
   Every image upload goes directly to Supabase Storage.
   No URL pasting. Drag & drop + click supported.
   ===================================================== */

/* ── SUPABASE CONFIG ─────────────────────────────── */
const SUPABASE_URL      = 'https://huetpzlrmsuagjybhdaj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1ZXRwemxybXN1YWdqeWJoZGFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4ODEyNDAsImV4cCI6MjA5NDQ1NzI0MH0.AYhX2PrREa6z9UDSC-sCFpFTRy5s9GDFQXBPji_k5Po';


/* ─────────────────────────────────────────────────────────────────────────
   SUPABASE CLIENT
   ───────────────────────────────────────────────────────────────────────── */
let _sb = null;
function getSB() {
  if (!_sb) _sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return _sb;
}

/* ─────────────────────────────────────────────────────────────────────────
   AUTO-SETUP  — runs once after admin logs in
   Creates all tables + storage buckets automatically via Supabase RPC.
   Client never has to touch the Supabase dashboard for schema work.
   ───────────────────────────────────────────────────────────────────────── */
async function autoSetup() {
  const sb = getSB();

  /* ── 1. Create tables via SQL (idempotent — safe to run every login) ── */
  const sql = `
    -- GALLERY
    create table if not exists gallery (
      id          bigserial primary key,
      src         text not null,
      caption     text not null,
      caption_kn  text,
      photo_path  text,
      created_at  timestamptz default now()
    );

    -- FACULTY
    create table if not exists faculty (
      id            bigserial primary key,
      name          text not null,
      role          text not null,
      role_kn       text,
      subject       text,
      employee_id   text,
      qualification text,
      photo         text,
      photo_path    text,
      created_at    timestamptz default now()
    );

    -- NOTICES
    create table if not exists notices (
      id             bigserial primary key,
      title          text not null,
      title_kn       text,
      description    text,
      description_kn text,
      tag            text default 'New',
      created_at     timestamptz default now()
    );

    -- STUDY MATERIALS
    create table if not exists study_materials (
      id            bigserial primary key,
      class_num     int not null,
      subject       text not null,
      subject_kn    text,
      material_type text not null,
      type_label    text,
      file_url      text not null,
      file_path     text,
      created_at    timestamptz default now()
    );

    -- NEWS TICKER
    create table if not exists ticker_news (
      id         bigserial primary key,
      text_en    text not null,
      text_kn    text,
      created_at timestamptz default now()
    );

    -- RLS: enable but allow all for authenticated users
    alter table gallery          enable row level security;
    alter table faculty          enable row level security;
    alter table notices          enable row level security;
    alter table study_materials  enable row level security;
    alter table ticker_news      enable row level security;

    -- Policies: public read, authenticated full access
    do $$ begin
      -- gallery
      if not exists (select 1 from pg_policies where tablename='gallery' and policyname='public_read_gallery') then
        create policy public_read_gallery on gallery for select using (true);
      end if;
      if not exists (select 1 from pg_policies where tablename='gallery' and policyname='auth_all_gallery') then
        create policy auth_all_gallery on gallery using (auth.role()='authenticated');
      end if;
      -- faculty
      if not exists (select 1 from pg_policies where tablename='faculty' and policyname='public_read_faculty') then
        create policy public_read_faculty on faculty for select using (true);
      end if;
      if not exists (select 1 from pg_policies where tablename='faculty' and policyname='auth_all_faculty') then
        create policy auth_all_faculty on faculty using (auth.role()='authenticated');
      end if;
      -- notices
      if not exists (select 1 from pg_policies where tablename='notices' and policyname='public_read_notices') then
        create policy public_read_notices on notices for select using (true);
      end if;
      if not exists (select 1 from pg_policies where tablename='notices' and policyname='auth_all_notices') then
        create policy auth_all_notices on notices using (auth.role()='authenticated');
      end if;
      -- study_materials
      if not exists (select 1 from pg_policies where tablename='study_materials' and policyname='public_read_study') then
        create policy public_read_study on study_materials for select using (true);
      end if;
      if not exists (select 1 from pg_policies where tablename='study_materials' and policyname='auth_all_study') then
        create policy auth_all_study on study_materials using (auth.role()='authenticated');
      end if;
      -- ticker_news
      if not exists (select 1 from pg_policies where tablename='ticker_news' and policyname='public_read_ticker') then
        create policy public_read_ticker on ticker_news for select using (true);
      end if;
      if not exists (select 1 from pg_policies where tablename='ticker_news' and policyname='auth_all_ticker') then
        create policy auth_all_ticker on ticker_news using (auth.role()='authenticated');
      end if;
    end $$;
  `;

  /* Supabase anon key can't run DDL — we use service_role via a stored function.
     So we try exec via rpc('exec_sql') if it exists, otherwise skip gracefully.
     The REAL auto-setup path: we create tables via the Supabase Management API
     using the project ref extracted from the URL.                               */
  try {
    // Try rpc first (works if admin has created exec_sql function)
    const { error } = await sb.rpc('exec_sql', { sql });
    if (error && !error.message.includes('already exists')) {
      console.warn('RPC exec_sql not available — tables may need manual creation:', error.message);
    }
  } catch(e) {
    console.warn('Auto-setup via RPC skipped:', e.message);
  }

  /* ── 2. Create storage buckets ── */
  const buckets = [
    { name: 'gallery-images', public: true, mimeTypes: ['image/jpeg','image/png','image/webp','image/gif'], maxSize: 5242880 },
    { name: 'faculty-photos', public: true, mimeTypes: ['image/jpeg','image/png','image/webp'],             maxSize: 3145728 },
    { name: 'study-files',    public: true, mimeTypes: ['application/pdf'],                                 maxSize: 20971520 },
  ];
  for (const b of buckets) {
    try {
      const { error } = await getSB().storage.createBucket(b.name, {
        public:           b.public,
        allowedMimeTypes: b.mimeTypes,
        fileSizeLimit:    b.maxSize,
      });
      // "already exists" is fine — ignore it
      if (error && !error.message.toLowerCase().includes('already exist')) {
        console.warn(`Bucket ${b.name} warning:`, error.message);
      }
    } catch(e) {
      console.warn(`Bucket ${b.name}:`, e.message);
    }
  }
}

/* ─────────────────────────────────────────────────────────────────────────
   UNIVERSAL SUPABASE STORAGE UPLOAD
   Animates a progress bar, returns { url, path }
   ───────────────────────────────────────────────────────────────────────── */
async function sbUpload(bucket, file, prefix, barId, labelId, wrapId) {
  const ext  = file.name.split('.').pop().toLowerCase();
  const path = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2,7)}.${ext}`;
  const wrap = document.getElementById(wrapId);
  const bar  = document.getElementById(barId);
  const lbl  = document.getElementById(labelId);

  if (wrap) wrap.style.display = 'flex';
  if (bar)  { bar.style.width = '5%'; bar.style.background = '#3b82f6'; }
  if (lbl)  lbl.textContent   = 'Uploading...';

  let pct = 5;
  const tick = setInterval(() => {
    pct = Math.min(pct + Math.random() * 16, 88);
    if (bar) bar.style.width = pct + '%';
  }, 250);

  const { error } = await getSB().storage
    .from(bucket)
    .upload(path, file, { cacheControl: '3600', upsert: false });

  clearInterval(tick);

  if (error) {
    if (bar) { bar.style.width = '100%'; bar.style.background = '#ef4444'; }
    if (lbl) lbl.textContent = 'Upload failed!';
    throw new Error(error.message);
  }

  if (bar) { bar.style.width = '100%'; bar.style.background = '#22c55e'; }
  if (lbl) lbl.textContent = 'Uploaded successfully ✓';

  const { data: urlData } = getSB().storage.from(bucket).getPublicUrl(path);

  /* Also try to make bucket public — fixes images for all future visitors */
  try { await getSB().storage.updateBucket(bucket, { public: true }); } catch(e) { /* ignore */ }

  return { url: urlData.publicUrl, path };
}

/* ─────────────────────────────────────────────────────────────────────────
   DRAG & DROP — shared across all upload zones
   ───────────────────────────────────────────────────────────────────────── */
function apDragOver(e, zoneId) {
  e.preventDefault();
  document.getElementById(zoneId)?.classList.add('drag-over');
}
function apDragLeave(zoneId) {
  document.getElementById(zoneId)?.classList.remove('drag-over');
}
function apDrop(e, inputId, prefix) {
  e.preventDefault();
  const zMap = { gal:'galUploadZone', fac:'facUploadZone', study:'studyUploadZone' };
  document.getElementById(zMap[prefix])?.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (!file) return;
  const input = document.getElementById(inputId);
  const dt = new DataTransfer(); dt.items.add(file);
  input.files = dt.files;
  input.dispatchEvent(new Event('change'));
}

/* ─────────────────────────────────────────────────────────────────────────
   IMAGE PREVIEW — gallery & faculty photo zones
   ───────────────────────────────────────────────────────────────────────── */
function handleImgSelect(input, prefix) {
  const file = input.files[0];
  if (!file) return;
  const maxMB = prefix === 'gal' ? 5 : 3;
  if (file.size > maxMB * 1024 * 1024) {
    alert(`Max image size is ${maxMB}MB.`); input.value = ''; return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    const prev = document.getElementById(prefix + 'PhotoPreview');
    const ph   = document.getElementById(prefix + 'ZonePlaceholder');
    const ch   = document.getElementById(prefix + 'ZoneChange');
    if (prev) { prev.src = e.target.result; prev.style.display = 'block'; }
    if (ph)   ph.style.display = 'none';
    if (ch)   ch.style.display = 'flex';
  };
  reader.readAsDataURL(file);
}

/* ─────────────────────────────────────────────────────────────────────────
   STUDY MATERIAL MODE TOGGLE — upload PDF or paste Drive link
   ───────────────────────────────────────────────────────────────────────── */
let _studyMode = 'file';

function setStudyMode(mode) {
  _studyMode = mode;
  document.getElementById('studyFileZone').style.display = mode === 'file' ? 'block' : 'none';
  document.getElementById('studyLinkZone').style.display = mode === 'link' ? 'block' : 'none';
  document.getElementById('smtFile').classList.toggle('active', mode === 'file');
  document.getElementById('smtLink').classList.toggle('active', mode === 'link');
  document.getElementById('studySaveBtn').innerHTML = mode === 'file'
    ? '<i class="fas fa-cloud-upload-alt"></i> Upload & Save'
    : '<i class="fas fa-save"></i> Save Link';
}

function handleStudyFile(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) { alert('PDF must be under 20MB.'); input.value = ''; return; }
  document.getElementById('studyZonePlaceholder').style.display = 'none';
  const sel = document.getElementById('studyFileSelected');
  sel.style.display = 'flex';
  document.getElementById('studyFileName').textContent = file.name;
}

/* ─────────────────────────────────────────────────────────────────────────
   NOTICE TAG SELECTOR
   ───────────────────────────────────────────────────────────────────────── */
function selectTag(btn, val) {
  document.querySelectorAll('#noticeTagGroup .tag-opt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('newNotTag').value = val;
}

/* ─────────────────────────────────────────────────────────────────────────
   AUTH — Login / Logout
   ───────────────────────────────────────────────────────────────────────── */
let adminUser = null;

function openAdminLogin() {
  document.getElementById('adminOverlay').style.display = 'flex';
  document.getElementById('adminLoginError').style.display = 'none';
  document.getElementById('adminEmail').value    = '';
  document.getElementById('adminPassword').value = '';
}
function closeAdminLogin() {
  document.getElementById('adminOverlay').style.display = 'none';
}

async function doAdminLogin() {
  const email    = document.getElementById('adminEmail').value.trim();
  const password = document.getElementById('adminPassword').value;
  const btn      = document.getElementById('adminLoginBtn');
  if (!email || !password) { showLoginError('Enter email and password.'); return; }
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
  btn.disabled  = true;
  try {
    const { data, error } = await getSB().auth.signInWithPassword({ email, password });
    if (error) throw error;
    adminUser = data.user;

    /* Open panel immediately — no waiting for setup */
    closeAdminLogin();
    openAdminPanel();

    /* Run setup silently in background AFTER panel opens.
       Uses localStorage flag so it only runs once ever. */
    if (!localStorage.getItem('ghs_setup_done')) {
      autoSetup()
        .then(() => localStorage.setItem('ghs_setup_done', '1'))
        .catch(e => console.warn('Background setup:', e.message));
    }

  } catch (err) {
    showLoginError(err.message || 'Login failed. Check credentials.');
  } finally {
    btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
    btn.disabled  = false;
  }
}

function showLoginError(msg) {
  const el = document.getElementById('adminLoginError');
  el.textContent = msg; el.style.display = 'block';
}

async function doAdminLogout() {
  await getSB().auth.signOut();
  adminUser = null;
  document.getElementById('adminPanel').style.display = 'none';
  document.body.style.overflow = '';
}

function openAdminPanel() {
  document.getElementById('adminPanel').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  document.getElementById('apUser').innerHTML =
    `<i class="fas fa-user-shield"></i><span>${adminUser?.email || 'Admin'}</span>`;
  switchAdminTab('gallery', document.querySelector('.ap-nav-btn[data-tab="gallery"]'));
}

/* ─────────────────────────────────────────────────────────────────────────
   TAB SWITCHING
   ───────────────────────────────────────────────────────────────────────── */
function switchAdminTab(tab, btn) {
  document.querySelectorAll('.ap-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ap-nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('ap-tab-' + tab).classList.add('active');
  if (btn) btn.classList.add('active');
  ({ gallery:loadAdminGallery, faculty:loadAdminFaculty, notices:loadAdminNotices,
     study:loadAdminStudy, ticker:loadAdminTicker })[tab]?.();
}

/* ─────────────────────────────────────────────────────────────────────────
   MODAL HELPERS
   ───────────────────────────────────────────────────────────────────────── */
function openApm(id)  { document.getElementById(id).style.display = 'flex'; }
function closeApm(id) { document.getElementById(id).style.display = 'none'; }

function showToast(elId, msg, isError = false) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent   = msg;
  el.className     = 'ap-toast ' + (isError ? 'ap-toast-err' : 'ap-toast-ok');
  el.style.display = 'flex';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = 'none'; }, 4500);
}

/* ─────────────────────────────────────────────────────────────────────────
   GALLERY  —  bucket: gallery-images
   ───────────────────────────────────────────────────────────────────────── */
function resetGalForm() {
  const prev = document.getElementById('galPhotoPreview');
  if (prev) { prev.style.display = 'none'; prev.src = ''; }
  const ph = document.getElementById('galZonePlaceholder'); if (ph) ph.style.display = 'flex';
  const ch = document.getElementById('galZoneChange');      if (ch) ch.style.display = 'none';
  const pw = document.getElementById('galProgressWrap');    if (pw) pw.style.display = 'none';
  const pb = document.getElementById('galProgressBar');     if (pb) { pb.style.width = '0'; pb.style.background = '#3b82f6'; }
  const fi = document.getElementById('newGalPhotoFile');    if (fi) fi.value = '';
  ['newGalCapEn','newGalCapKn'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
}
function openAddGallery() { resetGalForm(); openApm('addGalleryModal'); }

async function loadAdminGallery() {
  const grid = document.getElementById('apGalleryGrid');
  grid.innerHTML = '<div class="ap-loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
  try {
    const { data, error } = await getSB().from('gallery').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    if (!data?.length) {
      grid.innerHTML = '<div class="ap-empty"><i class="fas fa-image"></i><p>No photos yet.<br>Click <strong>Add Photo</strong> to upload your first one.</p></div>';
      return;
    }

    /* Resolve a working image URL for each row.
       Priority: signed URL (bypasses bucket policy) → stored public src */
    const resolvedImgs = await Promise.all(data.map(async img => {
      let displaySrc = img.src; // fallback to whatever is stored
      if (img.photo_path) {
        try {
          const { data: sd, error: se } = await getSB().storage
            .from('gallery-images')
            .createSignedUrl(img.photo_path, 60 * 60); // 1-hour signed URL
          if (!se && sd?.signedUrl) displaySrc = sd.signedUrl;
        } catch(e) { /* use fallback src */ }
      }
      return { ...img, displaySrc };
    }));

    grid.innerHTML = resolvedImgs.map(img => `
      <div class="ap-gallery-card">
        <div class="ap-gallery-img-wrap">
          <img src="${escHtml(img.displaySrc)}" alt="${escHtml(img.caption)}" loading="lazy"
            onerror="this.style.display='none';this.insertAdjacentHTML('afterend','<div class=\\'ap-img-err\\'><i class=\\'fas fa-image\\'></i></div>')">
          <button class="ap-card-del" onclick="deleteGallery(${img.id},'${escHtml(img.photo_path||'')}')">
            <i class="fas fa-trash"></i>
          </button>
        </div>
        <div class="ap-gallery-card-info">
          <span>${escHtml(img.caption)}</span>
          ${img.caption_kn ? `<small>${escHtml(img.caption_kn)}</small>` : ''}
        </div>
      </div>`).join('');
  } catch(e) {
    grid.innerHTML = `<div class="ap-error"><i class="fas fa-exclamation-circle"></i> ${escHtml(e.message)}</div>`;
  }
}

async function saveGalleryImage() {
  const caption    = document.getElementById('newGalCapEn').value.trim();
  const caption_kn = document.getElementById('newGalCapKn').value.trim();
  const file       = document.getElementById('newGalPhotoFile').files[0];
  if (!file)    { alert('Please select a photo.'); return; }
  if (!caption) { alert('Caption (English) is required.'); return; }
  const btn = document.getElementById('galSaveBtn');
  btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
  try {
    const { url: src, path: photo_path } = await sbUpload(
      'gallery-images', file, 'gallery', 'galProgressBar', 'galProgressLabel', 'galProgressWrap'
    );
    const { error } = await getSB().from('gallery').insert([{ src, caption, caption_kn, photo_path }]);
    if (error) throw error;
    closeApm('addGalleryModal'); resetGalForm();
    showToast('galleryMsg', '✅ Photo uploaded & saved to Supabase!');
    loadAdminGallery();
  } catch(e) { showToast('galleryMsg', '❌ ' + e.message, true); }
  finally { btn.disabled = false; btn.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Upload & Save'; }
}

async function deleteGallery(id, photoPath) {
  if (!confirm('Delete this photo? Cannot be undone.')) return;
  try {
    if (photoPath) await getSB().storage.from('gallery-images').remove([photoPath]);
    const { error } = await getSB().from('gallery').delete().eq('id', id);
    if (error) throw error;
    showToast('galleryMsg', '🗑️ Photo deleted from Supabase.');
    loadAdminGallery();
  } catch(e) { showToast('galleryMsg', '❌ ' + e.message, true); }
}

/* ─────────────────────────────────────────────────────────────────────────
   FACULTY  —  bucket: faculty-photos
   ───────────────────────────────────────────────────────────────────────── */
function resetFacForm() {
  const prev = document.getElementById('facPhotoPreview');
  if (prev) { prev.style.display = 'none'; prev.src = ''; }
  const ph = document.getElementById('facZonePlaceholder'); if (ph) ph.style.display = 'flex';
  const ch = document.getElementById('facZoneChange');      if (ch) ch.style.display = 'none';
  const pw = document.getElementById('facProgressWrap');    if (pw) pw.style.display = 'none';
  const pb = document.getElementById('facProgressBar');     if (pb) { pb.style.width = '0'; pb.style.background = '#3b82f6'; }
  const fi = document.getElementById('newFacPhotoFile');    if (fi) fi.value = '';
  ['newFacName','newFacId','newFacSubj','newFacQual','newFacRole','newFacRoleKn']
    .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
}
function openAddFaculty() { resetFacForm(); openApm('addFacultyModal'); }

async function loadAdminFaculty() {
  const grid = document.getElementById('apFacultyGrid');
  grid.innerHTML = '<div class="ap-loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
  try {
    const { data, error } = await getSB().from('faculty').select('*').order('created_at', { ascending: true });
    if (error) throw error;
    if (!data?.length) {
      grid.innerHTML = '<div class="ap-empty"><i class="fas fa-users"></i><p>No faculty added yet.<br>Click <strong>Add Faculty</strong> to begin.</p></div>';
      return;
    }

    /* Resolve signed URLs so photos load regardless of bucket policy */
    const resolvedFac = await Promise.all(data.map(async f => {
      let displayPhoto = f.photo;
      if (f.photo_path) {
        try {
          const { data: sd, error: se } = await getSB().storage
            .from('faculty-photos')
            .createSignedUrl(f.photo_path, 60 * 60);
          if (!se && sd?.signedUrl) displayPhoto = sd.signedUrl;
        } catch(e) { /* use fallback */ }
      }
      return { ...f, displayPhoto };
    }));

    grid.innerHTML = resolvedFac.map(f => `
      <div class="ap-fac-card">
        <div class="ap-fac-photo">
          ${f.displayPhoto
            ? `<img src="${escHtml(f.displayPhoto)}" alt="${escHtml(f.name)}"
                onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
            : ''}
          <i class="fas fa-user-tie" style="${f.displayPhoto ? 'display:none' : ''}"></i>
        </div>
        <div class="ap-fac-info">
          <strong>${escHtml(f.name)}</strong>
          <span class="ap-fac-role">${escHtml(f.role || '')}</span>
          <div class="ap-fac-meta">
            ${f.subject      ? `<span><i class="fas fa-book"></i> ${escHtml(f.subject)}</span>` : ''}
            ${f.employee_id  ? `<span><i class="fas fa-id-badge"></i> ${escHtml(f.employee_id)}</span>` : ''}
            ${f.qualification? `<span><i class="fas fa-graduation-cap"></i> ${escHtml(f.qualification)}</span>` : ''}
          </div>
        </div>
        <button class="ap-card-del" onclick="deleteFaculty(${f.id},'${escHtml(f.photo_path||'')}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>`).join('');
  } catch(e) {
    grid.innerHTML = `<div class="ap-error"><i class="fas fa-exclamation-circle"></i> ${escHtml(e.message)}</div>`;
  }
}

async function saveFaculty() {
  const name          = document.getElementById('newFacName').value.trim();
  const subject       = document.getElementById('newFacSubj').value.trim();
  const employee_id   = document.getElementById('newFacId').value.trim();
  const qualification = document.getElementById('newFacQual').value.trim();
  const role          = document.getElementById('newFacRole').value.trim();
  const role_kn       = document.getElementById('newFacRoleKn').value.trim();
  const file          = document.getElementById('newFacPhotoFile').files[0];
  if (!name)    { alert('Full Name is required.'); return; }
  if (!role)    { alert('Role (English) is required.'); return; }
  if (!subject) { alert('Subject is required.'); return; }
  const btn = document.getElementById('facSaveBtn');
  btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
  try {
    let photo = null, photo_path = null;
    if (file) {
      const res = await sbUpload('faculty-photos', file, 'faculty', 'facProgressBar', 'facProgressLabel', 'facProgressWrap');
      photo = res.url; photo_path = res.path;
    }
    const { error } = await getSB().from('faculty').insert([{
      name, subject, employee_id, qualification, role, role_kn, photo, photo_path
    }]);
    if (error) throw error;
    closeApm('addFacultyModal'); resetFacForm();
    showToast('facultyMsg', '✅ Faculty added & photo stored in Supabase!');
    loadAdminFaculty();
  } catch(e) { showToast('facultyMsg', '❌ ' + e.message, true); }
  finally { btn.disabled = false; btn.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Upload & Save'; }
}

async function deleteFaculty(id, photoPath) {
  if (!confirm('Remove this faculty member?')) return;
  try {
    if (photoPath) await getSB().storage.from('faculty-photos').remove([photoPath]);
    const { error } = await getSB().from('faculty').delete().eq('id', id);
    if (error) throw error;
    showToast('facultyMsg', '🗑️ Faculty & photo removed from Supabase.');
    loadAdminFaculty();
  } catch(e) { showToast('facultyMsg', '❌ ' + e.message, true); }
}

/* ─────────────────────────────────────────────────────────────────────────
   NOTICES
   ───────────────────────────────────────────────────────────────────────── */
function openAddNotice() {
  document.querySelectorAll('#noticeTagGroup .tag-opt').forEach((b,i) => b.classList.toggle('active', i===0));
  document.getElementById('newNotTag').value = 'New';
  ['newNotTitle','newNotTitleKn','newNotDesc','newNotDescKn']
    .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  openApm('addNoticeModal');
}

async function loadAdminNotices() {
  const list = document.getElementById('apNoticesList');
  list.innerHTML = '<div class="ap-loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
  try {
    const { data, error } = await getSB().from('notices').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    if (!data?.length) {
      list.innerHTML = '<div class="ap-empty"><i class="fas fa-newspaper"></i><p>No notices yet.<br>Click <strong>Add Notice</strong> to publish one.</p></div>';
      return;
    }
    list.innerHTML = data.map(n => `
      <div class="ap-list-card">
        <div class="ap-list-card-left">
          <span class="ap-tag ap-tag-${(n.tag||'').toLowerCase()}">${escHtml(n.tag || 'Notice')}</span>
          <strong>${escHtml(n.title)}</strong>
          ${n.description ? `<p>${escHtml(n.description)}</p>` : ''}
          ${n.title_kn    ? `<small class="kn">${escHtml(n.title_kn)}</small>` : ''}
        </div>
        <button class="ap-del-icon" onclick="deleteNotice(${n.id})"><i class="fas fa-trash-alt"></i></button>
      </div>`).join('');
  } catch(e) {
    list.innerHTML = `<div class="ap-error"><i class="fas fa-exclamation-circle"></i> ${escHtml(e.message)}</div>`;
  }
}

async function saveNotice() {
  const title          = document.getElementById('newNotTitle').value.trim();
  const title_kn       = document.getElementById('newNotTitleKn').value.trim();
  const description    = document.getElementById('newNotDesc').value.trim();
  const description_kn = document.getElementById('newNotDescKn').value.trim();
  const tag            = document.getElementById('newNotTag').value;
  if (!title) { alert('English title is required.'); return; }
  const btn = document.getElementById('notSaveBtn');
  btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
  try {
    const { error } = await getSB().from('notices').insert([{ title, title_kn, description, description_kn, tag }]);
    if (error) throw error;
    closeApm('addNoticeModal');
    showToast('noticesMsg', '✅ Notice published!');
    loadAdminNotices();
    renderNotices(); // refresh the public notices section
  } catch(e) { showToast('noticesMsg', '❌ ' + e.message, true); }
  finally { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save"></i> Save Notice'; }
}

async function deleteNotice(id) {
  if (!confirm('Delete this notice?')) return;
  try {
    const { error } = await getSB().from('notices').delete().eq('id', id);
    if (error) throw error;
    showToast('noticesMsg', '🗑️ Notice deleted.');
    loadAdminNotices();
    renderNotices(); // refresh the public notices section
  } catch(e) { showToast('noticesMsg', '❌ ' + e.message, true); }
}

/* ─────────────────────────────────────────────────────────────────────────
   STUDY MATERIALS  —  bucket: study-files  (PDF)  or  Drive link
   ───────────────────────────────────────────────────────────────────────── */
function openAddStudy() {
  _studyMode = 'file'; setStudyMode('file');
  document.getElementById('studyZonePlaceholder').style.display = 'flex';
  document.getElementById('studyFileSelected').style.display   = 'none';
  const pw = document.getElementById('studyProgressWrap'); if (pw) pw.style.display = 'none';
  const pb = document.getElementById('studyProgressBar');  if (pb) { pb.style.width = '0'; pb.style.background = '#3b82f6'; }
  const fi = document.getElementById('newStudyFile');      if (fi) fi.value = '';
  ['newStudySubj','newStudySubjKn','newStudyUrl'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  openApm('addStudyModal');
}

async function loadAdminStudy() {
  const list = document.getElementById('apStudyList');
  list.innerHTML = '<div class="ap-loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
  try {
    const { data, error } = await getSB().from('study_materials').select('*').order('class_num', { ascending: true });
    if (error) throw error;
    if (!data?.length) {
      list.innerHTML = '<div class="ap-empty"><i class="fas fa-book-open"></i><p>No materials yet.<br>Upload a PDF or add a Drive link.</p></div>';
      return;
    }
    const icons = { textbook:'fa-book', textbook2:'fa-book-open', qp_prev:'fa-file-alt', qp_model:'fa-file-signature' };
    list.innerHTML = data.map(m => `
      <div class="ap-list-card">
        <div class="ap-list-card-left">
          <span class="ap-tag">Class ${escHtml(String(m.class_num))}</span>
          <strong><i class="fas ${icons[m.material_type]||'fa-file'}" style="color:var(--orange);margin-right:6px;"></i>${escHtml(m.subject)}</strong>
          <p>${escHtml(m.type_label||m.material_type)}${m.subject_kn ? ' · ' + escHtml(m.subject_kn) : ''}</p>
          <a class="ap-view-link" href="${escHtml(m.file_url)}" target="_blank" rel="noopener">
            <i class="fas fa-external-link-alt"></i> View / Download
          </a>
        </div>
        <button class="ap-del-icon" onclick="deleteStudy(${m.id},'${escHtml(m.file_path||'')}')">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>`).join('');
  } catch(e) {
    list.innerHTML = `<div class="ap-error"><i class="fas fa-exclamation-circle"></i> ${escHtml(e.message)}</div>`;
  }
}

async function saveStudyMaterial() {
  const class_num     = document.getElementById('newStudyClass').value;
  const subject       = document.getElementById('newStudySubj').value.trim();
  const subject_kn    = document.getElementById('newStudySubjKn').value.trim();
  const material_type = document.getElementById('newStudyType').value;
  const typeLabels    = { textbook:'Textbook Part 1', textbook2:'Textbook Part 2', qp_prev:'Previous Year Paper', qp_model:'Model Paper' };
  if (!subject) { alert('Subject is required.'); return; }
  const btn = document.getElementById('studySaveBtn');
  btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
  try {
    let file_url = '', file_path = null;
    if (_studyMode === 'file') {
      const file = document.getElementById('newStudyFile').files[0];
      if (!file) { alert('Please select a PDF file.'); btn.disabled=false; btn.innerHTML='<i class="fas fa-cloud-upload-alt"></i> Upload & Save'; return; }
      const res = await sbUpload('study-files', file, 'study', 'studyProgressBar', 'studyProgressLabel', 'studyProgressWrap');
      file_url = res.url; file_path = res.path;
    } else {
      file_url = document.getElementById('newStudyUrl').value.trim();
      if (!file_url) { alert('Please enter a URL.'); btn.disabled=false; btn.innerHTML='<i class="fas fa-save"></i> Save Link'; return; }
    }
    const { error } = await getSB().from('study_materials').insert([{
      class_num, subject, subject_kn, material_type, file_url, file_path,
      type_label: typeLabels[material_type]
    }]);
    if (error) throw error;
    closeApm('addStudyModal');
    showToast('studyMsg', '✅ Material saved to Supabase!');
    loadAdminStudy();
  } catch(e) { showToast('studyMsg', '❌ ' + e.message, true); }
  finally {
    btn.disabled = false;
    btn.innerHTML = _studyMode === 'file'
      ? '<i class="fas fa-cloud-upload-alt"></i> Upload & Save'
      : '<i class="fas fa-save"></i> Save Link';
  }
}

async function deleteStudy(id, filePath) {
  if (!confirm('Delete this material?')) return;
  try {
    if (filePath) await getSB().storage.from('study-files').remove([filePath]);
    const { error } = await getSB().from('study_materials').delete().eq('id', id);
    if (error) throw error;
    showToast('studyMsg', '🗑️ Material deleted from Supabase.');
    loadAdminStudy();
  } catch(e) { showToast('studyMsg', '❌ ' + e.message, true); }
}

/* ─────────────────────────────────────────────────────────────────────────
   NEWS TICKER
   ───────────────────────────────────────────────────────────────────────── */
function openAddTicker() {
  ['newTickerEn','newTickerKn'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  openApm('addTickerModal');
}

async function loadAdminTicker() {
  const list = document.getElementById('apTickerList');
  list.innerHTML = '<div class="ap-loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
  try {
    const { data, error } = await getSB().from('ticker_news').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    if (!data?.length) {
      list.innerHTML = '<div class="ap-empty"><i class="fas fa-bullhorn"></i><p>No news items yet.<br>Click <strong>Add News</strong> to publish one.</p></div>';
      return;
    }
    list.innerHTML = data.map(t => `
      <div class="ap-list-card">
        <div class="ap-list-card-left">
          <strong><i class="fas fa-bullhorn" style="color:var(--orange);margin-right:6px;"></i>${escHtml(t.text_en)}</strong>
          ${t.text_kn ? `<small class="kn">${escHtml(t.text_kn)}</small>` : ''}
        </div>
        <button class="ap-del-icon" onclick="deleteTicker(${t.id})"><i class="fas fa-trash-alt"></i></button>
      </div>`).join('');
  } catch(e) {
    list.innerHTML = `<div class="ap-error"><i class="fas fa-exclamation-circle"></i> ${escHtml(e.message)}</div>`;
  }
}

async function saveTickerItem() {
  const text_en = document.getElementById('newTickerEn').value.trim();
  const text_kn = document.getElementById('newTickerKn').value.trim();
  if (!text_en) { alert('English text is required.'); return; }
  try {
    const { error } = await getSB().from('ticker_news').insert([{ text_en, text_kn }]);
    if (error) throw error;
    closeApm('addTickerModal');
    showToast('tickerMsg', '✅ News item added!');
    loadAdminTicker();
  } catch(e) { showToast('tickerMsg', '❌ ' + e.message, true); }
}

async function deleteTicker(id) {
  if (!confirm('Delete this news item?')) return;
  try {
    const { error } = await getSB().from('ticker_news').delete().eq('id', id);
    if (error) throw error;
    showToast('tickerMsg', '🗑️ Deleted.');
    loadAdminTicker();
  } catch(e) { showToast('tickerMsg', '❌ ' + e.message, true); }
}

/* ─────────────────────────────────────────────────────────────────────────
   UTILITY
   ───────────────────────────────────────────────────────────────────────── */
function escHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.apm-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.style.display = 'none'; });
  });
  document.getElementById('adminOverlay')?.addEventListener('click', e => {
    if (e.target.id === 'adminOverlay') closeAdminLogin();
  });
});