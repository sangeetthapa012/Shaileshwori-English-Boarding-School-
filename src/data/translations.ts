import { Language } from '../contexts/LanguageContext';
import { EventCategoryFilter, GalleryCategory, PageId } from './schoolData';

export interface UiTranslations {
  skipToMain: string;
  nav: Record<PageId, string>;
  navDropdown: {
    aboutOverview: string;
    missionVision: string;
    principalMessage: string;
    philosophyValues: string;
    academicPrograms: string;
    subjectsCurriculum: string;
    teachingMethodology: string;
  };
  header: {
    primaryNavAria: string;
    mobileNavAria: string;
    switchToLight: string;
    switchToDark: string;
    lightMode: string;
    darkMode: string;
    openMenu: string;
    closeMenu: string;
    current: string;
    languageSelectorAria: string;
    englishOption: string;
    nepaliOption: string;
    logoAlt: string;
  };
  breadcrumb: {
    ariaLabel: string;
    home: string;
  };
  footer: {
    quickNav: string;
    schoolAndContact: string;
    copyrightSuffix: string;
    locationLine: string;
    facebookAria: string;
    mailAria: string;
    instagramAria: string;
    youtubeAria: string;
  };
  home: {
    heroImageAlt: string;
    heroFallback: string;
    exploreSchool: string;
    contactUs: string;
    welcomeKicker: string;
    welcomeTitle: string;
    welcomeParagraph1Prefix: string;
    welcomeParagraph1Middle: string;
    welcomeParagraph1Suffix: string;
    welcomeParagraph2: string;
    readMoreAbout: string;
    welcomeClassroomAlt: string;
    glanceKicker: string;
    glanceTitle: string;
    principalKicker: string;
    facilitiesKicker: string;
    facilitiesTitle: string;
    viewAllFacilities: string;
    eventsKicker: string;
    eventsTitle: string;
    eventsSubtitle: string;
    exploreAllActivities: string;
    photographsCountLabel: string;
    voicesKicker: string;
    voicesTitle: string;
    galleryKicker: string;
    galleryTitle: string;
    viewFullGallery: string;
    faqKicker: string;
    faqTitle: string;
    faqSubtitle: string;
    guidedVisits: string;
    safeDisciplined: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaSubtitle: string;
    exploreAcademics: string;
  };
  learningStages: {
    kicker: string;
    title: string;
    intro: string;
    viewFullAcademics: string;
    compulsoryOptionalStreams: string;
    educationalFocus: string;
    compulsorySubjectsTitle: string;
    optionalSubjectsTitle: string;
  };
  leadershipStaff: {
    kicker: string;
    title: string;
    introPrefix: string;
    introSuffix: string;
    browseDirectory: string;
  };
  seeAchievements: {
    kicker: string;
    title: string;
    subtitle: string;
    highestGpaLabel: string;
    schoolLabel: string;
  };
  learningFacilities: {
    kicker: string;
    title: string;
    intro: string;
    viewLargerAriaPrefix: string;
    closePreviewAria: string;
    prevPhotoAria: string;
    nextPhotoAria: string;
    imageErrorText: string;
  };
  fourPillars: {
    kicker: string;
    title: string;
    intro1: string;
    intro2: string;
    pillarLabel: string;
  };
  testimonials: {
    carouselAria: string;
    parentLabel: string;
    studentLabel: string;
    viewFromAriaPrefix: string;
    slideHint: string;
  };
  visuals: {
    principalRoleShort: string;
    facultyPhotoPlaceholder: string;
    hygieneStandard: string;
    waterSanitation: string;
    hygieneCaption: string;
    fieldLearning: string;
    kailaliSudurpashchim: string;
    excursionCaption: string;
  };
  about: {
    kicker: string;
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    currentLabel: string;
    overviewKicker: string;
    overviewTitle: string;
    overviewP1Suffix: string;
    overviewP2: string;
    overviewNote: string;
    courtyardAlt: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    valuesKicker: string;
    valuesTitle: string;
    valuesSubtitle: string;
    cultureImageAlt: string;
    cultureKicker: string;
    cultureTitle: string;
    cultureBody: string;
    safeRoutinesTitle: string;
    safeRoutinesBody: string;
    familyPartnershipTitle: string;
    familyPartnershipBody: string;
    principalKicker: string;
    scheduleVisit: string;
  };
  academics: {
    kicker: string;
    title: string;
    subtitle: string;
    currentLabel: string;
    subjectsKicker: string;
    subjectsTitle: string;
    subjectsSubtitle: string;
    methodologyKicker: string;
    methodologyTitle: string;
    methodologyPillars: { title: string; description: string }[];
    labImageAlt: string;
    holisticTitle: string;
    developmentAreas: string[];
    inquirePrograms: string;
  };
  teachers: {
    kicker: string;
    title: string;
    subtitle: string;
    currentLabel: string;
    directoryKicker: string;
    directoryTitle: string;
    searchPlaceholder: string;
    searchAria: string;
    departments: Record<
      'All' | 'Administration' | 'Languages' | 'Mathematics & Science' | 'Computer & Tech' | 'Activities & Sports',
      string
    >;
    showingPrefix: string;
    showingMiddle: string;
    showingSuffix: string;
    clearFilters: string;
    emptyTitle: string;
    emptyBody: string;
    viewProfileDetails: string;
    closeDialogAria: string;
    subjectFocusLabel: string;
    qualificationsLabel: string;
    roleOverviewLabel: string;
  };
  facilitiesPage: {
    kicker: string;
    title: string;
    subtitle: string;
    currentLabel: string;
    additionalKicker: string;
    additionalTitle: string;
  };
  eventsPage: {
    kicker: string;
    title: string;
    subtitle: string;
    currentLabel: string;
    introTitle: string;
    introBody: string;
    filterAria: string;
    filterLabels: Record<EventCategoryFilter, string>;
    showingPrefix: string;
    photoSingular: string;
    photoPlural: string;
    categoryPrefix: string;
    openViewerAriaPrefix: string;
    closeViewerAria: string;
    prevAria: string;
    nextAria: string;
    loadError: string;
  };
  galleryPage: {
    kicker: string;
    title: string;
    subtitle: string;
    currentLabel: string;
    filterLabels: Record<GalleryCategory, string>;
    showingPrefix: string;
    showingSuffix: string;
    openViewerAriaPrefix: string;
    closeViewerAria: string;
    prevAria: string;
    nextAria: string;
    loadError: string;
  };
  contactPage: {
    kicker: string;
    title: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    currentLabel: string;
    cardSubtitle: string;
    locationLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    connectWithUs: string;
    formKicker: string;
    formTitle: string;
    formNote: string;
    validatedTitle: string;
    validatedPrefix: string;
    validatedMiddle: string;
    validatedSuffix: string;
    sendEmailNow: string;
    resetForm: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    fullNameError: string;
    phoneFieldLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    emailError: string;
    topicLabel: string;
    topics: {
      general: string;
      admission: string;
      visit: string;
      academics: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    requiredNote: string;
    submitButton: string;
    faqSectionTitle: string;
  };
  map: {
    guideTitle: string;
    openGoogleMaps: string;
    iframeTitle: string;
    addressLine: string;
    getDirections: string;
  };
}

const EN_UI: UiTranslations = {
  skipToMain: 'Skip to main content',
  nav: {
    home: 'Home',
    about: 'About Us',
    academics: 'Academics',
    teachers: 'Our Teachers',
    facilities: 'Facilities',
    events: 'Events',
    gallery: 'Gallery',
    contact: 'Contact Us',
  },
  navDropdown: {
    aboutOverview: 'School Overview',
    missionVision: 'Mission & Vision',
    principalMessage: "Principal's Message",
    philosophyValues: 'Philosophy & Core Values',
    academicPrograms: 'Academic Programs',
    subjectsCurriculum: 'Subjects & Curriculum',
    teachingMethodology: 'Teaching Methodology',
  },
  header: {
    primaryNavAria: 'Primary Navigation',
    mobileNavAria: 'Mobile Navigation',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    current: 'Current',
    languageSelectorAria: 'Select website language',
    englishOption: 'English',
    nepaliOption: 'नेपाली',
    logoAlt: 'Shaileshwori English Boarding School logo',
  },
  breadcrumb: {
    ariaLabel: 'Breadcrumb',
    home: 'Home',
  },
  footer: {
    quickNav: 'Quick Navigation',
    schoolAndContact: 'School & Contact',
    copyrightSuffix: 'All rights reserved.',
    locationLine: 'Dhangadhi-5, Kailali · Sudurpashchim Province, Nepal',
    facebookAria: 'School Facebook Page',
    mailAria: 'School Email Contact',
    instagramAria: 'School Instagram Page',
    youtubeAria: 'School YouTube Channel',
  },
  home: {
    heroImageAlt: 'Shaileshwori English Boarding School building in Dhangadhi-5, Kailali',
    heroFallback: 'Shaileshwori English Boarding School · Dhangadhi-5, Kailali',
    exploreSchool: 'Explore Our School',
    contactUs: 'Contact Us',
    welcomeKicker: 'Welcome to Our School',
    welcomeTitle: 'A Supportive Foundation for Curious Young Minds',
    welcomeParagraph1Prefix: 'Located in ',
    welcomeParagraph1Middle: ', ',
    welcomeParagraph1Suffix:
      ' is dedicated to providing structured, English-medium education in an environment built on mutual respect, discipline, and steady intellectual growth.',
    welcomeParagraph2:
      'Our educational philosophy brings together strong foundational literacy and numeracy, guided science and digital exploration, and ethical character formation so students grow into thoughtful, capable individuals.',
    readMoreAbout: 'Read More About Us',
    welcomeClassroomAlt:
      'Students studying attentively inside a classroom at Shaileshwori English Boarding School',
    glanceKicker: 'School at a Glance',
    glanceTitle: 'Core Pillars of Our Learning Environment',
    principalKicker: "Principal's Message",
    facilitiesKicker: 'School Infrastructure',
    facilitiesTitle: 'Facilities Designed for Safe, Active Learning',
    viewAllFacilities: 'View All Facilities',
    eventsKicker: 'Co-Curricular Life',
    eventsTitle: 'Events & School Activities',
    eventsSubtitle:
      'Celebrating achievements, creativity, culture and learning beyond the classroom across sports, cultural heritage, field visits, and interactive classroom showcases.',
    exploreAllActivities: 'Explore All Activities',
    photographsCountLabel: 'Photographs',
    voicesKicker: 'Community Perspectives',
    voicesTitle: 'Voices from Parents & Students',
    galleryKicker: 'School Photo Preview',
    galleryTitle: 'Life at Shaileshwori English Boarding School',
    viewFullGallery: 'View Full Gallery',
    faqKicker: 'Parent Information',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle:
      'Helpful answers for families exploring admissions, school visits, and daily school life in Dhangadhi-5, Kailali.',
    guidedVisits: 'Guided School Visits Welcome',
    safeDisciplined: 'Safe & Disciplined School',
    ctaKicker: 'Admissions & School Visits',
    ctaTitle: 'Give Your Child the Foundation for a Successful Future.',
    ctaSubtitle:
      'Visit Shaileshwori English Boarding School in Dhangadhi-5, Kailali to learn about our academic programs, meet our team, and explore our classrooms in person.',
    exploreAcademics: 'Explore Academics',
  },
  learningStages: {
    kicker: 'Academic Framework',
    title: 'Structure and Stages of Student Learning',
    intro:
      "At Shaileshwori English Boarding School, learning is organised into four progressive educational stages. Each stage is designed to support students' intellectual, physical, social, creative, and personal development. Our educational structure provides learners with age-appropriate knowledge and skills, building a strong foundation for lifelong learning and future success.",
    viewFullAcademics: 'View Full Academics',
    compulsoryOptionalStreams: 'Compulsory & Optional Streams',
    educationalFocus: 'Educational Focus',
    compulsorySubjectsTitle: '1. Compulsory Subjects',
    optionalSubjectsTitle: '2. Optional Subjects',
  },
  leadershipStaff: {
    kicker: 'Leadership & School Team',
    title: 'Dedicated Educators & Mentors',
    introPrefix:
      'Meet the educational leadership, academic coordination, and administrative team supporting students and daily school operations at ',
    introSuffix: '.',
    browseDirectory: 'Browse Staff Directory',
  },
  seeAchievements: {
    kicker: 'Academic Excellence · 2081',
    title: 'SEE Examination Achievements',
    subtitle:
      'Recognizing the academic accomplishment and dedication of our 2081 Secondary Education Examination (SEE) batches.',
    highestGpaLabel: 'Highest GPA',
    schoolLabel: 'Secondary Education Examination (SEE)',
  },
  learningFacilities: {
    kicker: 'Core Academic Spaces',
    title: 'Our Learning Facilities',
    intro:
      'Thoughtful, modern learning facilities help transform classroom lessons into lasting understanding. By combining technology, interactive instruction, and practical observation, our academic spaces encourage curiosity, active participation, and real-world readiness.',
    viewLargerAriaPrefix: 'View larger preview of',
    closePreviewAria: 'Close image preview',
    prevPhotoAria: 'Previous facility photograph',
    nextPhotoAria: 'Next facility photograph',
    imageErrorText: 'Unable to load photograph preview.',
  },
  fourPillars: {
    kicker: 'Educational Philosophy',
    title: 'The Four Pillars of Education',
    intro1:
      'Education plays a fundamental role in personal growth and social development. It is not a miracle cure or a magic formula that can solve every problem or fulfil every dream. Rather, it is one of the most important means of promoting deeper and more harmonious human development while helping to reduce poverty, exclusion, ignorance, oppression, and conflict.',
    intro2:
      'Education provides individuals with the knowledge, skills, and values needed to face the challenges of a rapidly changing world. It is a lifelong journey that prepares people to grow, contribute to society, and build a better future.',
    pillarLabel: 'Pillar',
  },
  testimonials: {
    carouselAria: 'Voices from parents and students. Slide or swipe left and right to view.',
    parentLabel: 'Parent',
    studentLabel: 'Student',
    viewFromAriaPrefix: 'View testimonial from',
    slideHint: 'Slide left or right',
  },
  visuals: {
    principalRoleShort: 'Principal',
    facultyPhotoPlaceholder: 'Faculty Photo Placeholder',
    hygieneStandard: 'School Hygiene Standard',
    waterSanitation: 'Water & Sanitation',
    hygieneCaption: 'Filtered Drinking Water & Daily Maintained Restrooms',
    fieldLearning: 'Field Learning',
    kailaliSudurpashchim: 'Kailali & Sudurpashchim',
    excursionCaption: 'Guided Educational Excursions & Outdoor Observation',
  },
  about: {
    kicker: 'About Our Institution',
    title: 'Dedicated to Steadfast Learning & Character',
    subtitlePrefix: 'Serving students and families in ',
    subtitleSuffix: ' through thoughtful English-medium education and respectful school culture.',
    currentLabel: 'About Us',
    overviewKicker: 'Overview & Background',
    overviewTitle: 'Rooted in Dhangadhi-5, Focused on Every Learner',
    overviewP1Suffix:
      ' is an English-medium school located in Dhangadhi-5, Kailali, Sudurpashchim Province, Nepal. Established to serve local families seeking dependable academics and disciplined upbringing, the school centers daily learning around clarity, responsibility, and personal attention.',
    overviewP2:
      'Rather than treating education as hurried memorization, our school background emphasizes consistent classroom routines, open teacher-parent communication, and balanced engagement across academic studies, sports, and cultural expression.',
    overviewNote:
      'Institutional note: Historical establishment year and official registration records can be inserted here directly once verified by the school administration.',
    courtyardAlt: 'School courtyard and building environment',
    visionTitle: 'Our Vision',
    visionBody:
      'To nurture thoughtful, principled, and confident young learners in Dhangadhi and Sudurpashchim Province who carry both strong academic foundations and genuine care for their community.',
    missionTitle: 'Our Mission',
    missionBody:
      'To deliver structured, student-centered English-medium instruction supported by safe classrooms, practical learning spaces, ethical guidance, and active partnership with families.',
    valuesKicker: 'Educational Philosophy & Values',
    valuesTitle: 'Principles Guiding Daily School Life',
    valuesSubtitle:
      'Every morning assembly, classroom lesson, and school activity reflects four enduring commitments.',
    cultureImageAlt: 'Calm reading room and academic atmosphere',
    cultureKicker: 'School Identity & Culture',
    cultureTitle: 'Calm, Orderly & Welcoming Atmosphere',
    cultureBody:
      'From neat uniforms and punctual morning assemblies to respectful classroom dialogue, our school culture encourages students to take pride in cleanliness, kindness, and steady preparation.',
    safeRoutinesTitle: 'Safe School Routines',
    safeRoutinesBody: 'Supervised grounds, clean drinking water, and attentive student care.',
    familyPartnershipTitle: 'Family Partnership',
    familyPartnershipBody: "Constructive parent-teacher dialogue supporting each student's progress.",
    principalKicker: "Principal's Message",
    scheduleVisit: 'Schedule a School Visit',
  },
  academics: {
    kicker: 'Academic Framework',
    title: 'Academics Built on Clarity & Steady Progress',
    subtitle:
      'Structured academic stages, foundational subjects, and thoughtful teaching practices tailored to support growing learners.',
    currentLabel: 'Academics',
    subjectsKicker: 'Subjects & Curriculum',
    subjectsTitle: 'Core Subject Areas',
    subjectsSubtitle:
      "Instruction follows Nepal's national educational standards in English medium, balancing analytical subjects with strong language and civic foundations.",
    methodologyKicker: 'Teaching Methodology',
    methodologyTitle: 'How Classroom Learning Happens Every Day',
    methodologyPillars: [
      {
        title: 'Concept-First Instruction',
        description:
          'Lessons begin with clear explanations, visual examples, and guided classroom questions before written practice.',
      },
      {
        title: 'Regular Formative Feedback',
        description:
          'Steady homework review, notebook organization, and periodic assessments keep parents informed without unnecessary pressure.',
      },
      {
        title: 'Practical Application',
        description:
          'Science demonstrations, library reading periods, and computer lab exercises connect textbook concepts to hands-on observation.',
      },
    ],
    labImageAlt: 'Students learning in science and computer laboratory',
    holisticTitle: 'Holistic Student Development',
    developmentAreas: [
      'Public Speaking, Morning Assembly Presentations & Debate',
      'Bilingual Reading Fluency in English & Nepali',
      'Teamwork & Sportsmanship through House Athletics',
      'Digital Responsibility & Foundational Computer Practice',
      'Environmental Care & Civic Responsibility Projects',
      'Structured Study Habits & Time Management',
    ],
    inquirePrograms: 'Inquire About Academic Programs',
  },
  teachers: {
    kicker: 'Faculty Directory',
    title: 'Our Teachers & Academic Mentors',
    subtitle:
      'Clearly labelled faculty profile placeholders organized by department. Verified teacher names, credentials, and portraits can be updated directly in the frontend configuration.',
    currentLabel: 'Our Teachers',
    directoryKicker: 'Department Directory',
    directoryTitle: 'Teaching Departments & Faculty Directory',
    searchPlaceholder: 'Search by role, subject, or placeholder...',
    searchAria: 'Search teachers',
    departments: {
      All: 'All',
      Administration: 'Administration',
      Languages: 'Languages',
      'Mathematics & Science': 'Mathematics & Science',
      'Computer & Tech': 'Computer & Tech',
      'Activities & Sports': 'Activities & Sports',
    },
    showingPrefix: 'Showing',
    showingMiddle: 'of',
    showingSuffix: 'faculty profiles',
    clearFilters: 'Clear filters',
    emptyTitle: 'No matching faculty profiles found',
    emptyBody: 'Try clearing the search query or selecting another department.',
    viewProfileDetails: 'View Profile Details',
    closeDialogAria: 'Close profile dialog',
    subjectFocusLabel: 'Subject / Focus Area',
    qualificationsLabel: 'Qualifications',
    roleOverviewLabel: 'Role Overview',
  },
  facilitiesPage: {
    kicker: 'School Infrastructure',
    title: 'Facilities Supporting Study, Inquiry & Wellbeing',
    subtitle:
      'Explore our classrooms, laboratories, open playground, sports grounds, and essential hygiene amenities at Dhangadhi-5, Kailali.',
    currentLabel: 'Facilities',
    additionalKicker: 'Grounds & Student Support',
    additionalTitle: 'Additional School Amenities',
  },
  eventsPage: {
    kicker: 'Co-Curricular Showcase',
    title: 'Events & School Activities',
    subtitle: 'Celebrating achievements, creativity, culture and learning beyond the classroom.',
    currentLabel: 'Events',
    introTitle: 'Student Life Across School & Community',
    introBody:
      'Alongside classroom instruction, Shaileshwori English Boarding School encourages active participation in athletics, cultural programs, educational field visits, and reading initiatives. Browse our activity categories below or click any photograph for a closer view.',
    filterAria: 'Filter school activities by category',
    filterLabels: {
      'All Activities': 'All Activities',
      'Annual Sports': 'Annual Sports',
      'Cultural Heritage & National Days': 'Cultural Heritage & National Days',
      'Field Visits': 'Field Visits',
      'Reading Week & Classroom Learning': 'Reading Week & Classroom Learning',
    },
    showingPrefix: 'Showing',
    photoSingular: 'activity photograph',
    photoPlural: 'activity photographs',
    categoryPrefix: 'Activity Category',
    openViewerAriaPrefix: 'Open in full-screen viewer:',
    closeViewerAria: 'Close activity image viewer',
    prevAria: 'Previous activity photograph',
    nextAria: 'Next activity photograph',
    loadError: 'Unable to load external photograph.',
  },
  galleryPage: {
    kicker: 'School Photography',
    title: 'Photo Gallery',
    subtitle:
      'Explore our school building, grounds, and student activities at Shaileshwori English Boarding School. Click any photograph to view it in full screen.',
    currentLabel: 'Gallery',
    filterLabels: {
      All: 'All',
      'School Building': 'School Building',
      'School Moments': 'School Moments',
    },
    showingPrefix: 'Showing',
    showingSuffix: 'official photographs',
    openViewerAriaPrefix: 'View full-screen image:',
    closeViewerAria: 'Close full-screen viewer',
    prevAria: 'Previous photograph',
    nextAria: 'Next photograph',
    loadError: 'Unable to load external photograph.',
  },
  contactPage: {
    kicker: 'Get in Touch',
    title: 'Contact Shaileshwori English Boarding School',
    subtitlePrefix: 'Visit our school in ',
    subtitleSuffix: ' or reach out to our office during school hours.',
    currentLabel: 'Contact Us',
    cardSubtitle: 'Official Contact Details & Placeholders',
    locationLabel: 'School Location',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    hoursLabel: 'Office Hours',
    connectWithUs: 'Connect With Us',
    formKicker: 'Inquiry Form · Frontend Demonstration',
    formTitle: 'Send an Inquiry Message',
    formNote:
      'Validating and submitting this form opens your email app pre-addressed to sebs524215@gmail.com so you can send your inquiry directly.',
    validatedTitle: 'Inquiry Ready to Send',
    validatedPrefix: 'Thank you,',
    validatedMiddle: 'Your inquiry for',
    validatedSuffix:
      'has been validated and prepared for email to sebs524215@gmail.com. If your email app did not open automatically, click the email button below.',
    sendEmailNow: 'Send Email to sebs524215@gmail.com',
    resetForm: 'Reset Form',
    fullNameLabel: 'Parent / Visitor Name *',
    fullNamePlaceholder: 'Enter full name',
    fullNameError: 'Please enter your full name.',
    phoneFieldLabel: 'Phone Number *',
    phonePlaceholder: '+977-98XXXXXXXX',
    phoneError: 'Please enter a valid contact number.',
    emailFieldLabel: 'Email Address (Optional)',
    emailPlaceholder: 'name@example.com',
    emailError: 'Please enter a valid email address.',
    topicLabel: 'Inquiry Topic',
    topics: {
      general: 'General School Inquiry',
      admission: 'Admission & Grade Availability',
      visit: 'School Visit Request',
      academics: 'Academic & Facilities Question',
    },
    messageLabel: 'Message *',
    messagePlaceholder:
      'Write your question regarding admissions, school visits, or academics...',
    messageError: 'Please enter a brief message (at least 10 characters).',
    requiredNote: '* Required fields for validation demo',
    submitButton: 'Send',
    faqSectionTitle: 'Common Parent & Visitor Questions',
  },
  map: {
    guideTitle: 'School Location Guide · Dhangadhi-5, Kailali',
    openGoogleMaps: 'Open in Google Maps',
    iframeTitle:
      'Google Maps location for Shaileshwori English Boarding School, Dhangadhi-5, Kailali, Nepal',
    addressLine: 'Dhangadhi-5, Kailali, Sudurpashchim Province, Nepal.',
    getDirections: 'Get Directions',
  },
};

const NE_UI: UiTranslations = {
  skipToMain: 'मुख्य सामग्रीमा जानुहोस्',
  nav: {
    home: 'गृहपृष्ठ',
    about: 'हाम्रो बारेमा',
    academics: 'शैक्षिक कार्यक्रम',
    teachers: 'हाम्रा शिक्षकहरू',
    facilities: 'सुविधाहरू',
    events: 'कार्यक्रमहरू',
    gallery: 'ग्यालरी',
    contact: 'सम्पर्क',
  },
  navDropdown: {
    aboutOverview: 'विद्यालय परिचय',
    missionVision: 'लक्ष्य तथा दृष्टिकोण',
    principalMessage: 'प्रधानाध्यापकको सन्देश',
    philosophyValues: 'दर्शन र आधारभूत मूल्यहरू',
    academicPrograms: 'शैक्षिक कार्यक्रमहरू',
    subjectsCurriculum: 'विषय र पाठ्यक्रम',
    teachingMethodology: 'शिक्षण विधि',
  },
  header: {
    primaryNavAria: 'मुख्य नेभिगेसन',
    mobileNavAria: 'मोबाइल नेभिगेसन',
    switchToLight: 'उज्यालो मोडमा परिवर्तन गर्नुहोस्',
    switchToDark: 'अँध्यारो मोडमा परिवर्तन गर्नुहोस्',
    lightMode: 'उज्यालो मोड',
    darkMode: 'अँध्यारो मोड',
    openMenu: 'नेभिगेसन मेनु खोल्नुहोस्',
    closeMenu: 'नेभिगेसन मेनु बन्द गर्नुहोस्',
    current: 'हालको पृष्ठ',
    languageSelectorAria: 'वेबसाइटको भाषा छान्नुहोस्',
    englishOption: 'English',
    nepaliOption: 'नेपाली',
    logoAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको लोगो',
  },
  breadcrumb: {
    ariaLabel: 'ब्रेडक्रम्ब मार्ग',
    home: 'गृहपृष्ठ',
  },
  footer: {
    quickNav: 'द्रुत नेभिगेसन',
    schoolAndContact: 'विद्यालय र सम्पर्क',
    copyrightSuffix: 'सर्वाधिकार सुरक्षित।',
    locationLine: 'धनगढी–५, कैलाली · सुदूरपश्चिम प्रदेश, नेपाल',
    facebookAria: 'विद्यालयको फेसबुक पृष्ठ',
    mailAria: 'विद्यालयको इमेल सम्पर्क',
    instagramAria: 'विद्यालयको इन्स्टाग्राम पृष्ठ',
    youtubeAria: 'विद्यालयको युट्युब च्यानल',
  },
  home: {
    heroImageAlt: 'धनगढी–५, कैलालीस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको भवन',
    heroFallback: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूल · धनगढी–५, कैलाली',
    exploreSchool: 'विद्यालयबारे जान्नुहोस्',
    contactUs: 'सम्पर्क गर्नुहोस्',
    welcomeKicker: 'हाम्रो विद्यालयमा स्वागत छ',
    welcomeTitle: 'जिज्ञासु बालमस्तिष्कका लागि सबल र सहयोगी आधार',
    welcomeParagraph1Prefix: '',
    welcomeParagraph1Middle: ' मा अवस्थित ',
    welcomeParagraph1Suffix:
      ' आपसी सम्मान, अनुशासन र निरन्तर बौद्धिक विकासमा आधारित वातावरणमा व्यवस्थित अङ्ग्रेजी माध्यमको शिक्षा प्रदान गर्न समर्पित छ।',
    welcomeParagraph2:
      'हाम्रो शैक्षिक दर्शनले बलियो आधारभूत साक्षरता र गणनात्मक सीप, निर्देशित विज्ञान तथा डिजिटल अन्वेषण र नैतिक चरित्र निर्माणलाई एकसाथ जोड्दै विद्यार्थीहरूलाई सचेत र सक्षम व्यक्तित्व बनाउने लक्ष्य राख्दछ।',
    readMoreAbout: 'थप जानकारी पढ्नुहोस्',
    welcomeClassroomAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको कक्षाकोठामा ध्यानपूर्वक अध्ययन गर्दै विद्यार्थीहरू',
    glanceKicker: 'संक्षिप्तमा विद्यालय',
    glanceTitle: 'हाम्रो सिकाइ वातावरणका मुख्य आधारहरू',
    principalKicker: 'प्रधानाध्यापकको सन्देश',
    facilitiesKicker: 'विद्यालय पूर्वाधार',
    facilitiesTitle: 'सुरक्षित र सक्रिय सिकाइका लागि तयार सुविधाहरू',
    viewAllFacilities: 'सबै सुविधाहरू हेर्नुहोस्',
    eventsKicker: 'सह–पाठ्यक्रम जीवन',
    eventsTitle: 'कार्यक्रम तथा विद्यालय गतिविधिहरू',
    eventsSubtitle:
      'खेलकुद, सांस्कृतिक सम्पदा, शैक्षिक अवलोकन भ्रमण र अन्तरक्रियात्मक कक्षाकोठा प्रदर्शनीमार्फत कक्षाकोठाबाहिरका उपलब्धि, सिर्जनशीलता, संस्कृति र सिकाइको उत्सव।',
    exploreAllActivities: 'सबै गतिविधिहरू हेर्नुहोस्',
    photographsCountLabel: 'तस्वीरहरू',
    voicesKicker: 'समुदायको दृष्टिकोण',
    voicesTitle: 'अभिभावक तथा विद्यार्थीहरूका विचार',
    galleryKicker: 'विद्यालय तस्वीर झलक',
    galleryTitle: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको जीवन',
    viewFullGallery: 'सम्पूर्ण ग्यालरी हेर्नुहोस्',
    faqKicker: 'अभिभावक जानकारी',
    faqTitle: 'बारम्बार सोधिने प्रश्नहरू',
    faqSubtitle:
      'धनगढी–५, कैलालीमा भर्ना, विद्यालय अवलोकन र दैनिक विद्यालय जीवनबारे जानकारी लिन चाहने अभिभावकहरूका लागि उपयोगी उत्तरहरू।',
    guidedVisits: 'निर्देशित विद्यालय अवलोकनका लागि स्वागत छ',
    safeDisciplined: 'सुरक्षित तथा अनुशासित विद्यालय',
    ctaKicker: 'भर्ना तथा विद्यालय अवलोकन',
    ctaTitle: 'आफ्नो सन्तानको सफल भविष्यका लागि बलियो आधार दिनुहोस्।',
    ctaSubtitle:
      'हाम्रो शैक्षिक कार्यक्रमबारे बुझ्न, शिक्षक–कर्मचारीसँग भेट्न र कक्षाकोठाहरू प्रत्यक्ष अवलोकन गर्न धनगढी–५, कैलालीस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा पाल्नुहोस्।',
    exploreAcademics: 'शैक्षिक कार्यक्रम हेर्नुहोस्',
  },
  learningStages: {
    kicker: 'शैक्षिक संरचना',
    title: 'विद्यार्थी सिकाइको संरचना र तहहरू',
    intro:
      'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा सिकाइलाई चार क्रमिक शैक्षिक तहमा व्यवस्थित गरिएको छ। प्रत्येक तह विद्यार्थीहरूको बौद्धिक, शारीरिक, सामाजिक, सिर्जनात्मक र व्यक्तिगत विकासमा सहयोग पुर्‍याउने गरी तयार पारिएको छ। हाम्रो शैक्षिक संरचनाले उमेरअनुसारको ज्ञान र सीप प्रदान गर्दै जीवनपर्यन्त सिकाइ र भविष्यको सफलताका लागि बलियो आधार निर्माण गर्दछ।',
    viewFullAcademics: 'सम्पूर्ण शैक्षिक विवरण हेर्नुहोस्',
    compulsoryOptionalStreams: 'अनिवार्य तथा ऐच्छिक विषय समूह',
    educationalFocus: 'शैक्षिक उद्देश्य',
    compulsorySubjectsTitle: '१. अनिवार्य विषयहरू',
    optionalSubjectsTitle: '२. ऐच्छिक विषयहरू',
  },
  leadershipStaff: {
    kicker: 'नेतृत्व तथा विद्यालय टोली',
    title: 'समर्पित शिक्षक तथा मार्गदर्शकहरू',
    introPrefix: '',
    introSuffix:
      ' मा विद्यार्थीहरूलाई मार्गदर्शन गर्ने र दैनिक विद्यालय सञ्चालनमा सहयोग पुर्‍याउने शैक्षिक नेतृत्व, शैक्षिक समन्वय तथा प्रशासनिक टोलीसँग परिचित हुनुहोस्।',
    browseDirectory: 'शिक्षक तथा कर्मचारी सूची हेर्नुहोस्',
  },
  seeAchievements: {
    kicker: 'शैक्षिक उत्कृष्टता · २०८१',
    title: 'एस.ई.ई. परीक्षा उपलब्धिहरू',
    subtitle:
      'हाम्रो विद्यालयका २०८१ सालका माध्यमिक शिक्षा परीक्षा (एस.ई.ई.) ब्याचहरूको लगनशीलता र शैक्षिक उपलब्धिको सम्मान।',
    highestGpaLabel: 'उच्चतम जीपीए',
    schoolLabel: 'माध्यमिक शिक्षा परीक्षा (एस.ई.ई.)',
  },
  learningFacilities: {
    kicker: 'मुख्य शैक्षिक कक्षहरू',
    title: 'हाम्रा सिकाइ सुविधाहरू',
    intro:
      'सुविचारित र आधुनिक सिकाइ सुविधाहरूले कक्षाकोठाका पाठहरूलाई दीर्घकालीन बुझाइमा रूपान्तरण गर्न मद्दत गर्दछन्। प्रविधि, अन्तरक्रियात्मक शिक्षण र प्रयोगात्मक अवलोकनको संयोजनले विद्यार्थीहरूमा जिज्ञासा, सक्रिय सहभागिता र व्यावहारिक तयारीलाई प्रोत्साहित गर्दछ।',
    viewLargerAriaPrefix: 'ठूलो तस्वीर हेर्नुहोस्:',
    closePreviewAria: 'तस्वीर पूर्वावलोकन बन्द गर्नुहोस्',
    prevPhotoAria: 'अघिल्लो सुविधाको तस्वीर',
    nextPhotoAria: 'अर्को सुविधाको तस्वीर',
    imageErrorText: 'तस्वीर लोड गर्न सकिएन।',
  },
  fourPillars: {
    kicker: 'शैक्षिक दर्शन',
    title: 'शिक्षाका चार स्तम्भहरू',
    intro1:
      'व्यक्तिगत विकास र सामाजिक प्रगतिमा शिक्षाले आधारभूत भूमिका खेल्दछ। यो प्रत्येक समस्या समाधान गर्ने वा हरेक सपना पूरा गर्ने जादुई सूत्र होइन; बरु गरिबी, बहिष्करण, अज्ञानता, दमन र द्वन्द्व घटाउँदै अझ गहिरो र सामञ्जस्यपूर्ण मानव विकास प्रवर्द्धन गर्ने सबैभन्दा महत्वपूर्ण माध्यमहरूमध्ये एक हो।',
    intro2:
      'शिक्षाले व्यक्तिहरूलाई द्रुत गतिमा परिवर्तन भइरहेको संसारका चुनौतीहरूको सामना गर्न आवश्यक ज्ञान, सीप र मूल्यमान्यता प्रदान गर्दछ। यो जीवनभर चल्ने यात्रा हो, जसले मानिसहरूलाई अघि बढ्न, समाजमा योगदान दिन र राम्रो भविष्य निर्माण गर्न तयार पार्दछ।',
    pillarLabel: 'स्तम्भ',
  },
  testimonials: {
    carouselAria: 'अभिभावक तथा विद्यार्थीहरूका विचार। हेर्न बायाँ वा दायाँ सार्नुहोस्।',
    parentLabel: 'अभिभावक',
    studentLabel: 'विद्यार्थी',
    viewFromAriaPrefix: 'विचार हेर्नुहोस्:',
    slideHint: 'बायाँ वा दायाँ सार्नुहोस्',
  },
  visuals: {
    principalRoleShort: 'प्रधानाध्यापक',
    facultyPhotoPlaceholder: 'शिक्षक तस्वीर नमुना',
    hygieneStandard: 'विद्यालय सरसफाइ मापदण्ड',
    waterSanitation: 'खानेपानी र सरसफाइ',
    hygieneCaption: 'शुद्ध पिउने पानी र दैनिक सरसफाइ गरिने शौचालय',
    fieldLearning: 'स्थलगत सिकाइ',
    kailaliSudurpashchim: 'कैलाली र सुदूरपश्चिम',
    excursionCaption: 'निर्देशित शैक्षिक भ्रमण तथा बाह्य अवलोकन',
  },
  about: {
    kicker: 'हाम्रो संस्थाबारे',
    title: 'निरन्तर सिकाइ र असल चरित्र निर्माणप्रति समर्पित',
    subtitlePrefix: '',
    subtitleSuffix:
      ' मा विचारशील अङ्ग्रेजी माध्यमको शिक्षा र सम्मानजनक विद्यालय संस्कृतिमार्फत विद्यार्थी र अभिभावकहरूको सेवा गर्दै।',
    currentLabel: 'हाम्रो बारेमा',
    overviewKicker: 'परिचय तथा पृष्ठभूमि',
    overviewTitle: 'धनगढी–५ मा आधारित, प्रत्येक विद्यार्थीमा केन्द्रित',
    overviewP1Suffix:
      ' नेपालको सुदूरपश्चिम प्रदेशअन्तर्गत धनगढी–५, कैलालीमा अवस्थित एक अङ्ग्रेजी माध्यमको विद्यालय हो। भरपर्दो शैक्षिक गुणस्तर र अनुशासित हुर्काइ चाहने स्थानीय परिवारहरूको सेवा गर्ने उद्देश्यले स्थापित यस विद्यालयले दैनिक सिकाइलाई स्पष्टता, जिम्मेवारी र व्यक्तिगत ध्यानमा केन्द्रित गर्दछ।',
    overviewP2:
      'हतारको घोकन्ते रटाइको सट्टा हाम्रो विद्यालयले नियमित कक्षाकोठा अभ्यास, खुला शिक्षक–अभिभावक संवाद र अध्ययन, खेलकुद तथा सांस्कृतिक अभिव्यक्तिबीचको सन्तुलित सहभागितालाई जोड दिन्छ।',
    overviewNote:
      'संस्थागत नोट: विद्यालय प्रशासनबाट प्रमाणित भएपछि ऐतिहासिक स्थापना वर्ष र आधिकारिक दर्ता विवरण यहाँ सीधै समावेश गर्न सकिन्छ।',
    courtyardAlt: 'विद्यालय प्राङ्गण र शैक्षिक वातावरण',
    visionTitle: 'हाम्रो दृष्टिकोण (Vision)',
    visionBody:
      'धनगढी र सुदूरपश्चिम प्रदेशमा बलियो शैक्षिक आधारसँगै आफ्नो समुदायप्रति सच्चा सद्भाव राख्ने विचारशील, सिद्धान्तनिष्ठ र आत्मविश्वासी विद्यार्थीहरू तयार पार्नु।',
    missionTitle: 'हाम्रो लक्ष्य (Mission)',
    missionBody:
      'सुरक्षित कक्षाकोठा, प्रयोगात्मक सिकाइ कक्ष, नैतिक मार्गदर्शन र परिवारसँगको सक्रिय सहकार्यमार्फत व्यवस्थित, विद्यार्थी–केन्द्रित अङ्ग्रेजी माध्यमको शिक्षा प्रदान गर्नु।',
    valuesKicker: 'शैक्षिक दर्शन तथा मूल्यहरू',
    valuesTitle: 'दैनिक विद्यालय जीवनलाई मार्गदर्शन गर्ने सिद्धान्तहरू',
    valuesSubtitle:
      'प्रत्येक बिहानी प्रार्थना, कक्षाकोठाको पाठ र विद्यालय गतिविधिले चार दिगो प्रतिबद्धतालाई प्रतिबिम्बित गर्दछ।',
    cultureImageAlt: 'शान्त अध्ययन कक्ष र शैक्षिक वातावरण',
    cultureKicker: 'विद्यालय पहिचान तथा संस्कृति',
    cultureTitle: 'शान्त, व्यवस्थित र आत्मीय वातावरण',
    cultureBody:
      'सफा पोशाक र समयनिष्ठ बिहानी प्रार्थनादेखि सम्मानजनक कक्षाकोठा संवादसम्म, हाम्रो विद्यालय संस्कृतिले विद्यार्थीहरूलाई सरसफाइ, दयालु व्यवहार र नियमित तयारीप्रति गर्व गर्न सिकाउँछ।',
    safeRoutinesTitle: 'सुरक्षित विद्यालय दिनचर्या',
    safeRoutinesBody: 'निगरानीमा रहेको प्राङ्गण, शुद्ध पिउने पानी र विद्यार्थीको विशेष हेरचाह।',
    familyPartnershipTitle: 'अभिभावक सहकार्य',
    familyPartnershipBody: 'प्रत्येक विद्यार्थीको प्रगतिका लागि रचनात्मक अभिभावक–शिक्षक संवाद।',
    principalKicker: 'प्रधानाध्यापकको सन्देश',
    scheduleVisit: 'विद्यालय भ्रमणको समय लिनुहोस्',
  },
  academics: {
    kicker: 'शैक्षिक संरचना',
    title: 'स्पष्टता र निरन्तर प्रगतिमा आधारित शिक्षा',
    subtitle:
      'बढ्दै गरेका विद्यार्थीहरूलाई सहयोग पुर्‍याउन तयार पारिएका व्यवस्थित शैक्षिक तह, आधारभूत विषय र विचारशील शिक्षण अभ्यासहरू।',
    currentLabel: 'शैक्षिक कार्यक्रम',
    subjectsKicker: 'विषय तथा पाठ्यक्रम',
    subjectsTitle: 'मुख्य विषय क्षेत्रहरू',
    subjectsSubtitle:
      'नेपालको राष्ट्रिय शैक्षिक मापदण्डअनुसार अङ्ग्रेजी माध्यममा शिक्षण गरिन्छ, जसले विश्लेषणात्मक विषयसँगै भाषा र नागरिक आधारलाई सन्तुलित बनाउँछ।',
    methodologyKicker: 'शिक्षण विधि',
    methodologyTitle: 'कक्षाकोठामा दैनिक सिकाइ कसरी हुन्छ',
    methodologyPillars: [
      {
        title: 'अवधारणामा आधारित शिक्षण',
        description:
          'लिखित अभ्यासअघि स्पष्ट व्याख्या, दृश्य उदाहरण र निर्देशित कक्षाकोठा प्रश्नहरूबाट पाठ सुरु गरिन्छ।',
      },
      {
        title: 'नियमित निर्माणात्मक पृष्ठपोषण',
        description:
          'नियमित गृहकार्य जाँच, कापी व्यवस्थापन र आवधिक मूल्याङ्कनले अनावश्यक दबाब बिना अभिभावकलाई अद्यावधिक जानकारी दिन्छ।',
      },
      {
        title: 'व्यावहारिक प्रयोग',
        description:
          'विज्ञान प्रदर्शन, पठन गतिविधि र कम्प्युटर प्रयोगशाला अभ्यासले पाठ्यपुस्तकका अवधारणालाई प्रत्यक्ष अवलोकनसँग जोड्दछ।',
      },
    ],
    labImageAlt: 'विज्ञान र कम्प्युटर प्रयोगशालामा अध्ययन गर्दै विद्यार्थीहरू',
    holisticTitle: 'विद्यार्थीहरूको सर्वाङ्गीण विकास',
    developmentAreas: [
      'सार्वजनिक भाषण, बिहानी प्रार्थना प्रस्तुति र वादविवाद',
      'अङ्ग्रेजी र नेपाली दुवै भाषामा पठन दक्षता',
      'सदनात्मक खेलकुदमार्फत सहकार्य र खेल भावना',
      'डिजिटल जिम्मेवारी र आधारभूत कम्प्युटर अभ्यास',
      'वातावरण संरक्षण र नागरिक उत्तरदायित्व परियोजना',
      'व्यवस्थित अध्ययन बानी र समय व्यवस्थापन',
    ],
    inquirePrograms: 'शैक्षिक कार्यक्रमबारे सोधपुछ गर्नुहोस्',
  },
  teachers: {
    kicker: 'शिक्षक निर्देशिका',
    title: 'हाम्रा शिक्षक तथा शैक्षिक मार्गदर्शकहरू',
    subtitle:
      'विभागअनुसार व्यवस्थित स्पष्ट शिक्षक प्रोफाइल नमुनाहरू। प्रमाणित शिक्षकहरूको नाम, योग्यता र तस्वीर फ्रन्टएन्ड कन्फिगरेसनमा सीधै अद्यावधिक गर्न सकिन्छ।',
    currentLabel: 'हाम्रा शिक्षकहरू',
    directoryKicker: 'विभागगत विवरण',
    directoryTitle: 'शिक्षण विभाग तथा शिक्षक निर्देशिका',
    searchPlaceholder: 'पद, विषय वा नमुनाअनुसार खोज्नुहोस्...',
    searchAria: 'शिक्षक खोज्नुहोस्',
    departments: {
      All: 'सबै',
      Administration: 'प्रशासन',
      Languages: 'भाषा',
      'Mathematics & Science': 'गणित र विज्ञान',
      'Computer & Tech': 'कम्प्युटर र प्रविधि',
      'Activities & Sports': 'गतिविधि र खेलकुद',
    },
    showingPrefix: 'कुल',
    showingMiddle: 'मध्ये',
    showingSuffix: 'शिक्षक प्रोफाइल देखाइँदै',
    clearFilters: 'फिल्टर हटाउनुहोस्',
    emptyTitle: 'मिल्ने शिक्षक प्रोफाइल फेला परेन',
    emptyBody: 'खोज शब्द हटाएर वा अर्को विभाग छनोट गरी पुनः प्रयास गर्नुहोस्।',
    viewProfileDetails: 'प्रोफाइल विवरण हेर्नुहोस्',
    closeDialogAria: 'प्रोफाइल संवाद बन्द गर्नुहोस्',
    subjectFocusLabel: 'विषय / प्रमुख क्षेत्र',
    qualificationsLabel: 'शैक्षिक योग्यता',
    roleOverviewLabel: 'भूमिकाको संक्षिप्त विवरण',
  },
  facilitiesPage: {
    kicker: 'विद्यालय पूर्वाधार',
    title: 'अध्ययन, अन्वेषण र स्वास्थ्यमा सहयोग पुर्‍याउने सुविधाहरू',
    subtitle:
      'धनगढी–५, कैलालीस्थित हाम्रा कक्षाकोठा, प्रयोगशाला, खुला खेलमैदान, खेलकुद क्षेत्र र अत्यावश्यक सरसफाइ सुविधाहरू अवलोकन गर्नुहोस्।',
    currentLabel: 'सुविधाहरू',
    additionalKicker: 'मैदान तथा विद्यार्थी सहयोग',
    additionalTitle: 'अतिरिक्त विद्यालय सुविधाहरू',
  },
  eventsPage: {
    kicker: 'सह–पाठ्यक्रम प्रदर्शनी',
    title: 'कार्यक्रम तथा विद्यालय गतिविधिहरू',
    subtitle: 'कक्षाकोठाबाहिरका उपलब्धि, सिर्जनशीलता, संस्कृति र सिकाइको उत्सव।',
    currentLabel: 'कार्यक्रमहरू',
    introTitle: 'विद्यालय र समुदायमा विद्यार्थी जीवन',
    introBody:
      'कक्षाकोठा शिक्षणसँगै शैलेश्वरी इङ्लिस बोर्डिङ स्कूलले खेलकुद, सांस्कृतिक कार्यक्रम, शैक्षिक अवलोकन भ्रमण र पठन अभियानमा सक्रिय सहभागितालाई प्रोत्साहन गर्दछ। तलका गतिविधि श्रेणीहरू हेर्नुहोस् वा ठूलो तस्वीरका लागि कुनै पनि फोटोमा क्लिक गर्नुहोस्।',
    filterAria: 'श्रेणीअनुसार विद्यालय गतिविधि छान्नुहोस्',
    filterLabels: {
      'All Activities': 'सबै गतिविधिहरू',
      'Annual Sports': 'वार्षिक खेलकुद',
      'Cultural Heritage & National Days': 'सांस्कृतिक सम्पदा र राष्ट्रिय दिवस',
      'Field Visits': 'शैक्षिक भ्रमण',
      'Reading Week & Classroom Learning': 'पठन सप्ताह र कक्षाकोठा सिकाइ',
    },
    showingPrefix: 'देखाइएका गतिविधि तस्वीर:',
    photoSingular: 'थान',
    photoPlural: 'थान',
    categoryPrefix: 'गतिविधि श्रेणी',
    openViewerAriaPrefix: 'पूर्ण स्क्रिनमा खोल्नुहोस्:',
    closeViewerAria: 'गतिविधि तस्वीर दर्शक बन्द गर्नुहोस्',
    prevAria: 'अघिल्लो गतिविधि तस्वीर',
    nextAria: 'अर्को गतिविधि तस्वीर',
    loadError: 'बाह्य तस्वीर लोड गर्न सकिएन।',
  },
  galleryPage: {
    kicker: 'विद्यालय फोटोग्राफी',
    title: 'तस्वीर ग्यालरी',
    subtitle:
      'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको भवन, प्राङ्गण र विद्यार्थी गतिविधिहरू हेर्नुहोस्। पूर्ण स्क्रिनमा हेर्न कुनै पनि तस्वीरमा क्लिक गर्नुहोस्।',
    currentLabel: 'ग्यालरी',
    filterLabels: {
      All: 'सबै',
      'School Building': 'विद्यालय भवन',
      'School Moments': 'विद्यालय क्षणहरू',
    },
    showingPrefix: 'देखाइएका आधिकारिक तस्वीर:',
    showingSuffix: 'थान',
    openViewerAriaPrefix: 'पूर्ण स्क्रिन तस्वीर हेर्नुहोस्:',
    closeViewerAria: 'पूर्ण स्क्रिन दर्शक बन्द गर्नुहोस्',
    prevAria: 'अघिल्लो तस्वीर',
    nextAria: 'अर्को तस्वीर',
    loadError: 'बाह्य तस्वीर लोड गर्न सकिएन।',
  },
  contactPage: {
    kicker: 'सम्पर्कमा रहनुहोस्',
    title: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा सम्पर्क गर्नुहोस्',
    subtitlePrefix: '',
    subtitleSuffix:
      ' स्थित हाम्रो विद्यालयमा पाल्नुहोस् वा विद्यालय समयमा कार्यालयमा सम्पर्क गर्नुहोस्।',
    currentLabel: 'सम्पर्क',
    cardSubtitle: 'आधिकारिक सम्पर्क विवरण र नमुनाहरू',
    locationLabel: 'विद्यालयको ठेगाना',
    phoneLabel: 'फोन',
    emailLabel: 'इमेल',
    hoursLabel: 'कार्यालय समय',
    connectWithUs: 'हामीसँग जोडिनुहोस्',
    formKicker: 'सोधपुछ फारम · फ्रन्टएन्ड नमुना',
    formTitle: 'सोधपुछ सन्देश पठाउनुहोस्',
    formNote:
      'यो फारम प्रमाणित गरी पठाउँदा तपाईंको इमेल एप sebs524215@gmail.com ठेगानासहित खुल्नेछ, जहाँबाट तपाईंले आफ्नो सोधपुछ सन्देश सीधै पठाउन सक्नुहुनेछ।',
    validatedTitle: 'सोधपुछ इमेल पठाउन तयार छ',
    validatedPrefix: 'धन्यवाद,',
    validatedMiddle: 'तपाईंको सोधपुछ विषय',
    validatedSuffix:
      'को विवरण प्रमाणित भई sebs524215@gmail.com मा इमेल पठाउन तयार भएको छ। यदि तपाईंको इमेल एप स्वतः खुलेन भने तलको इमेल बटन थिच्नुहोस्।',
    sendEmailNow: 'sebs524215@gmail.com मा इमेल पठाउनुहोस्',
    resetForm: 'फारम रिसेट गर्नुहोस्',
    fullNameLabel: 'अभिभावक / आगन्तुकको नाम *',
    fullNamePlaceholder: 'पूरा नाम लेख्नुहोस्',
    fullNameError: 'कृपया आफ्नो पूरा नाम लेख्नुहोस्।',
    phoneFieldLabel: 'फोन नम्बर *',
    phonePlaceholder: '+९७७-९८XXXXXXXX',
    phoneError: 'कृपया मान्य सम्पर्क नम्बर लेख्नुहोस्।',
    emailFieldLabel: 'इमेल ठेगाना (ऐच्छिक)',
    emailPlaceholder: 'name@example.com',
    emailError: 'कृपया मान्य इमेल ठेगाना लेख्नुहोस्।',
    topicLabel: 'सोधपुछको विषय',
    topics: {
      general: 'सामान्य विद्यालय सोधपुछ',
      admission: 'भर्ना तथा कक्षा उपलब्धता',
      visit: 'विद्यालय भ्रमण अनुरोध',
      academics: 'शैक्षिक तथा सुविधासम्बन्धी प्रश्न',
    },
    messageLabel: 'सन्देश *',
    messagePlaceholder: 'भर्ना, विद्यालय भ्रमण वा शैक्षिक विषयमा आफ्नो प्रश्न लेख्नुहोस्...',
    messageError: 'कृपया कम्तीमा १० अक्षरको संक्षिप्त सन्देश लेख्नुहोस्।',
    requiredNote: '* प्रमाणीकरण नमुनाका लागि आवश्यक क्षेत्रहरू',
    submitButton: 'पठाउनुहोस्',
    faqSectionTitle: 'अभिभावक तथा आगन्तुकहरूका सामान्य प्रश्नहरू',
  },
  map: {
    guideTitle: 'विद्यालय स्थान मार्गदर्शक · धनगढी–५, कैलाली',
    openGoogleMaps: 'गुगल म्यापमा खोल्नुहोस्',
    iframeTitle: 'धनगढी–५, कैलाली, नेपालस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको गुगल म्याप स्थान',
    addressLine: 'धनगढी–५, कैलाली, सुदूरपश्चिम प्रदेश, नेपाल।',
    getDirections: 'दिशा–निर्देश हेर्नुहोस्',
  },
};

export function getUiText(language: Language): UiTranslations {
  return language === 'ne' ? NE_UI : EN_UI;
}
