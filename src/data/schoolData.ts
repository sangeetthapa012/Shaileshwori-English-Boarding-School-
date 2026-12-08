/**
 * Centralized School Content Configuration
 * -------------------------------------------------------------------------
 * Update this file to replace sample placeholders with verified school data
 * for Shaileshwori English Boarding School, Dhangadhi-5, Kailali, Nepal.
 */

export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'teachers'
  | 'facilities'
  | 'events'
  | 'gallery'
  | 'contact';

export const SCHOOL_INFO = {
  name: 'Shaileshwori English Boarding School',
  shortName: 'Shaileshwori School',
  motto: 'Education with inspiration, encouragement and culture',
  locationShort: 'Dhangadhi-5, Kailali, Nepal',
  locationFull: 'Dhangadhi Sub-Metropolitan City, Ward No. 5, Kailali, Sudurpashchim Province, Nepal',
  medium: 'English Medium Instruction',
  phonePlaceholder: '091-520431',
  secondaryPhonePlaceholder: '9848474097',
  emailPlaceholder: 'sebs524215@gmail.com',
  officeHours: 'Sunday – Friday · 9:00 AM – 4:00 PM',
  heroDescription:
    'A disciplined, welcoming learning community in Dhangadhi-5, Kailali dedicated to strong academic foundations, ethical character, and well-rounded student growth.',
};

export const CAMPUS_IMAGES = {
  heroBackground: 'https://i.ibb.co/67qzH1R3/file-00000000b528820887b01db5442cc819.png',
  campus: '/src/assets/images/hero_school_campus_1796392232386.jpg',
  classroom: '/src/assets/images/classroom_learning_1796392232542.jpg',
  scienceComputerLab: '/src/assets/images/science_computer_lab_1796392232470.jpg',
  library: '/src/assets/images/school_library_study_1796392231375.jpg',
  sports: '/assets/aistudio/FB_IMG_1796530225554_59226992.jpg',
  cultural: '/src/assets/images/cultural_annual_program_1796392233622.jpg',
};

export interface GlanceHighlight {
  id: string;
  label: string;
  headline: string;
  detail: string;
}

export const GLANCE_HIGHLIGHTS: GlanceHighlight[] = [
  {
    id: 'medium',
    label: 'Instructional Focus',
    headline: 'English-Medium Learning',
    detail: 'Clear conceptual instruction across core subjects alongside strong Nepali language proficiency.',
  },
  {
    id: 'campus',
    label: 'School Location',
    headline: 'Dhangadhi-5, Kailali',
    detail: 'Accessible, calm educational environment within Sudurpashchim Province.',
  },
  {
    id: 'guidance',
    label: 'Student Care',
    headline: 'Attentive Faculty Guidance',
    detail: 'Structured classroom mentorship that supports curiosity, regular study habits, and discipline.',
  },
  {
    id: 'holistic',
    label: 'Student Life',
    headline: 'Balanced Co-Curriculars',
    detail: 'Sports, cultural programs, literary clubs, and practical lab activities beyond textbooks.',
  },
];

export const PRINCIPAL_MESSAGE = {
  photoUrl: 'https://i.ibb.co/Cp8YBLTv/FB-IMG-1796408525660.jpg',
  namePlaceholder: 'Jagannath Jora',
  designation: 'Principal · Shaileshwori English Boarding School',
  greeting: 'Dear Parents, Guardians, Students, and Well-Wishers,',
  paragraphs: [
    'Welcome to Shaileshwori English Boarding School in Dhangadhi-5, Kailali. Education is at its finest when academic clarity grows hand in hand with integrity, respect, and curiosity about the world.',
    'Our daily commitment is to cultivate a calm, encouraging, and disciplined school atmosphere where every student is guided to ask thoughtful questions, build steady study habits, and take pride in both personal effort and community responsibility.',
    'We value a close partnership between families and educators. Together, we strive to help each learner develop the confidence, character, and foundational skills needed for a meaningful future.',
  ],
  signatureLabel: 'Jagannath Jora · Principal, Shaileshwori English Boarding School',
};

export interface SubjectItem {
  number: number;
  name: string;
}

export interface AcademicProgram {
  id: string;
  stageCode: string;
  level: string;
  educationalFocus: string;
  subjectsLabel: string;
  subjects?: SubjectItem[];
  compulsorySubjects?: SubjectItem[];
  optionalSubjects?: SubjectItem[];
  image?: string;
  imageAlt: string;
}

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'early-childhood',
    stageCode: 'Stage A',
    level: 'Early Childhood and Foundational Stage',
    educationalFocus:
      'Introduce young learners to essential knowledge, basic skills, creativity, communication, and social development through engaging learning experiences.',
    subjectsLabel: 'Subjects and Learning Areas',
    subjects: [
      { number: 1, name: 'English (Language Skills)' },
      { number: 2, name: 'Mathematics (Basic Calculations)' },
      { number: 3, name: 'General Knowledge' },
      { number: 4, name: 'Local Curriculum' },
      { number: 5, name: 'Art, Craft and Creative Activities' },
      { number: 6, name: 'Physical and Social Development' },
    ],
    image: 'https://i.ibb.co/j91QcDx3/FB-IMG-1796449798917.jpg',
    imageAlt:
      'Young learners engaged in classroom activities during the Early Childhood and Foundational Stage at Shaileshwori English Boarding School',
  },
  {
    id: 'primary',
    stageCode: 'Stage B',
    level: 'Primary Level Education',
    educationalFocus:
      'Develop essential literacy, numeracy, communication, scientific understanding, social awareness, and moral values.',
    subjectsLabel: 'Subjects',
    subjects: [
      { number: 1, name: 'Nepali' },
      { number: 2, name: 'English' },
      { number: 3, name: 'Mathematics' },
      { number: 4, name: 'Science' },
      { number: 5, name: 'Social Studies and Human Values (Hamro Serofero)' },
      { number: 6, name: 'Local Curriculum' },
    ],
    image: 'https://i.ibb.co/0pq5dzbJ/68688.jpg',
    imageAlt:
      'Students participating in Primary Level Education classroom learning at Shaileshwori English Boarding School',
  },
  {
    id: 'lower-secondary',
    stageCode: 'Stage C',
    level: 'Basic and Lower Secondary Stage',
    educationalFocus:
      "Strengthen students' academic knowledge, analytical thinking, practical skills, creativity, digital literacy, and understanding of society.",
    subjectsLabel: 'Subjects',
    subjects: [
      { number: 1, name: 'Nepali' },
      { number: 2, name: 'English' },
      { number: 3, name: 'Mathematics' },
      { number: 4, name: 'Science' },
      { number: 5, name: 'Social Studies and Human Values (Hamro Serofero)' },
      { number: 6, name: 'Local Curriculum' },
      { number: 7, name: 'Health, Physical and Creative Arts' },
      { number: 8, name: 'Computer (Grades 5–7)' },
    ],
    image: 'https://i.ibb.co/4nR3Mvhw/FB-IMG-1796449884621.jpg',
    imageAlt:
      'Students studying in the Basic and Lower Secondary Stage at Shaileshwori English Boarding School',
  },
  {
    id: 'secondary',
    stageCode: 'Stage D',
    level: 'Secondary Level Education',
    educationalFocus:
      'Prepare students for higher education and future career opportunities through advanced academic learning, independent thinking, problem-solving, and subject-specific knowledge.',
    subjectsLabel: 'Subjects',
    compulsorySubjects: [
      { number: 1, name: 'Nepali' },
      { number: 2, name: 'English' },
      { number: 3, name: 'Mathematics' },
      { number: 4, name: 'Science' },
      { number: 5, name: 'Social Studies and Human Values (Hamro Serofero)' },
    ],
    optionalSubjects: [
      { number: 6, name: 'Optional Mathematics' },
      { number: 7, name: 'Economics' },
      { number: 8, name: 'Computer Science' },
    ],
    image: 'https://i.ibb.co/0jDZ0m2s/FB-IMG-1796476332911.jpg',
    imageAlt: 'Secondary Level Education at Shaileshwori English Boarding School',
  },
];

export interface SubjectArea {
  code: string;
  title: string;
  description: string;
}

export const SUBJECT_AREAS: SubjectArea[] = [
  {
    code: '01',
    title: 'English Language & Literature',
    description: 'Grammar, reading comprehension, creative expression, and confident spoken communication.',
  },
  {
    code: '02',
    title: 'Nepali Language & Cultural Heritage',
    description: 'Fluency in written and spoken Nepali alongside appreciation for local and national literature.',
  },
  {
    code: '03',
    title: 'Mathematics & Logical Reasoning',
    description: 'Step-by-step problem solving, arithmetic fluency, geometry, and algebraic thinking.',
  },
  {
    code: '04',
    title: 'Science & Practical Inquiry',
    description: 'Observation-led learning in physics, chemistry, biology, and environmental stewardship.',
  },
  {
    code: '05',
    title: 'Social Studies & Civic Values',
    description: 'Understanding geography, Nepali history, community responsibility, and moral education.',
  },
  {
    code: '06',
    title: 'Computer & Digital Literacy',
    description: 'Responsible computing skills, keyboarding, foundational software tools, and safe digital habits.',
  },
];

export interface TeacherProfile {
  id: string;
  namePlaceholder: string;
  initials: string;
  designation: string;
  department: 'Administration' | 'Languages' | 'Mathematics & Science' | 'Computer & Tech' | 'Activities & Sports';
  subjectFocus: string;
  introduction: string;
  qualificationPlaceholder: string;
}

export const TEACHER_PROFILES: TeacherProfile[] = [
  {
    id: 'faculty-01',
    namePlaceholder: 'Faculty Profile 01 (Name Pending Verification)',
    initials: 'P1',
    designation: 'Principal / Academic Lead (Placeholder)',
    department: 'Administration',
    subjectFocus: 'School Leadership & Academic Supervision',
    introduction:
      'Placeholder profile representing academic administration, curriculum oversight, and parent-school coordination.',
    qualificationPlaceholder: 'Academic Credentials (To Be Updated)',
  },
  {
    id: 'faculty-02',
    namePlaceholder: 'Faculty Profile 02 (Name Pending Verification)',
    initials: 'E2',
    designation: 'English Language Educator (Placeholder)',
    department: 'Languages',
    subjectFocus: 'English Grammar, Reading & Literature',
    introduction:
      'Placeholder profile for English instruction focused on clear writing, reading comprehension, and confident speaking.',
    qualificationPlaceholder: 'Academic Credentials (To Be Updated)',
  },
  {
    id: 'faculty-03',
    namePlaceholder: 'Faculty Profile 03 (Name Pending Verification)',
    initials: 'M3',
    designation: 'Mathematics Educator (Placeholder)',
    department: 'Mathematics & Science',
    subjectFocus: 'Core & Applied Mathematics',
    introduction:
      'Placeholder profile for structured mathematics teaching emphasizing conceptual clarity and problem-solving practice.',
    qualificationPlaceholder: 'Academic Credentials (To Be Updated)',
  },
  {
    id: 'faculty-04',
    namePlaceholder: 'Faculty Profile 04 (Name Pending Verification)',
    initials: 'S4',
    designation: 'Science Laboratory Educator (Placeholder)',
    department: 'Mathematics & Science',
    subjectFocus: 'General Science & Practical Demonstrations',
    introduction:
      'Placeholder profile representing hands-on science instruction and supervised laboratory experiments.',
    qualificationPlaceholder: 'Academic Credentials (To Be Updated)',
  },
  {
    id: 'faculty-05',
    namePlaceholder: 'Faculty Profile 05 (Name Pending Verification)',
    initials: 'N5',
    designation: 'Nepali & Social Studies Educator (Placeholder)',
    department: 'Languages',
    subjectFocus: 'Nepali Language & Civic Studies',
    introduction:
      'Placeholder profile dedicated to Nepali fluency, composition, and thoughtful civic awareness.',
    qualificationPlaceholder: 'Academic Credentials (To Be Updated)',
  },
  {
    id: 'faculty-06',
    namePlaceholder: 'Faculty Profile 06 (Name Pending Verification)',
    initials: 'C6',
    designation: 'Computer Studies Instructor (Placeholder)',
    department: 'Computer & Tech',
    subjectFocus: 'Computer Fundamentals & Digital Lab',
    introduction:
      'Placeholder profile supporting practical workstation sessions, digital literacy, and safe technology habits.',
    qualificationPlaceholder: 'Academic Credentials (To Be Updated)',
  },
  {
    id: 'faculty-07',
    namePlaceholder: 'Faculty Profile 07 (Name Pending Verification)',
    initials: 'A7',
    designation: 'Physical Education & Activities Coordinator (Placeholder)',
    department: 'Activities & Sports',
    subjectFocus: 'Athletics, Team Sports & House Activities',
    introduction:
      'Placeholder profile guiding physical fitness, sportsmanship, morning assembly discipline, and co-curricular events.',
    qualificationPlaceholder: 'Academic Credentials (To Be Updated)',
  },
];

export interface LeadershipStaffMember {
  id:
    | 'chairperson'
    | 'vice-principal'
    | 'coordinator'
    | 'accountant'
    | 'pre-primary-coordinator'
    | 'other-teachers';
  name?: string;
  designation: string;
  secondaryDesignation?: string;
  roleCategory: string;
  image: string;
  imageAlt: string;
}

export const LEADERSHIP_STAFF: LeadershipStaffMember[] = [
  {
    id: 'chairperson',
    name: 'Nirpa Odd',
    designation: 'Chairperson',
    roleCategory: 'School Leadership',
    image: 'https://i.ibb.co/LhdvQsSp/IMG-20261208-WA0007.jpg',
    imageAlt: 'Nirpa Odd, Chairperson of Shaileshwori English Boarding School',
  },
  {
    id: 'vice-principal',
    name: 'Bindu Jora',
    designation: 'Vice-Principal',
    roleCategory: 'Educational Leadership',
    image: 'https://i.ibb.co/5gnQK0rW/1796479547629.jpg',
    imageAlt: 'Bindu Jora, Vice-Principal of Shaileshwori English Boarding School',
  },
  {
    id: 'coordinator',
    name: 'Chandra Dev Joshi',
    designation: 'Coordinator',
    secondaryDesignation: 'Mathematics Teacher (Grades 9 & 10)',
    roleCategory: 'Academic Coordination',
    image: 'https://i.ibb.co/yjwGs6J/FB-IMG-1796457045419.jpg',
    imageAlt:
      'Chandra Dev Joshi, Coordinator and Mathematics Teacher (Grades 9 & 10) at Shaileshwori English Boarding School',
  },
  {
    id: 'accountant',
    name: 'Ramesh Chaudhary',
    designation: 'Accountant',
    roleCategory: 'Administration & Finance',
    image: 'https://i.ibb.co/wFhpKG66/FB-IMG-1796476012993.jpg',
    imageAlt: 'Ramesh Chaudhary, Accountant of Shaileshwori English Boarding School',
  },
  {
    id: 'pre-primary-coordinator',
    name: 'Kabita Ale Magar',
    designation: 'Pre-Primary Coordinator',
    roleCategory: 'Early Childhood Coordination',
    image: 'https://i.ibb.co/8g05MdJs/file-000000002f84820887d22b3434d2f75c.png',
    imageAlt: 'Kabita Ale Magar, Pre-Primary Coordinator of Shaileshwori English Boarding School',
  },
  {
    id: 'other-teachers',
    designation: 'Other Teachers',
    roleCategory: 'Teaching Faculty',
    image: 'https://i.ibb.co/JYLPVLd/IMG-20261207-WA0018.jpg',
    imageAlt: 'Other Teachers at Shaileshwori English Boarding School',
  },
];

export interface SeeAchievementItem {
  id: string;
  batchTitle: string;
  highestGpa: string;
  image: string;
  imageAlt: string;
}

export const SEE_ACHIEVEMENTS: SeeAchievementItem[] = [
  {
    id: 'see-2081-1st',
    batchTitle: '2081 SEE Examination Batch – 1st',
    highestGpa: '3.85',
    image: 'https://i.ibb.co/Z1BKcwrr/IMG-20261207-WA0014.jpg',
    imageAlt: '2081 SEE Examination Batch – 1st at Shaileshwori English Boarding School',
  },
  {
    id: 'see-2081-2nd',
    batchTitle: '2081 SEE Examination Batch – 2nd',
    highestGpa: '3.95',
    image: 'https://i.ibb.co/0jVd2PN1/IMG-20261207-WA0024.jpg',
    imageAlt: '2081 SEE Examination Batch – 2nd at Shaileshwori English Boarding School',
  },
];

export interface LearningFacilityItem {
  id: 'computer-lab' | 'smart-classroom' | 'science-lab';
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const LEARNING_FACILITIES: LearningFacilityItem[] = [
  {
    id: 'computer-lab',
    title: 'Computer Laboratory',
    subtitle: 'Digital Literacy & Practical Computing',
    description:
      'Our Computer Lab provides students with opportunities to develop computer knowledge, digital literacy, and essential technology skills. It supports practical learning and helps students become familiar with the use of computers in education and everyday life.',
    image: 'https://i.ibb.co/tMYcPqw2/FB-IMG-1796450269764.jpg',
    imageAlt:
      'Students practicing computer skills inside the Computer Laboratory at Shaileshwori English Boarding School',
  },
  {
    id: 'smart-classroom',
    title: 'Well-Smart Classroom',
    subtitle: 'Interactive & Engaging Instruction',
    description:
      'Our Well-Smart Classroom supports an engaging and interactive learning environment. It encourages students to participate actively in classroom activities and makes teaching and learning more interesting through a modern classroom experience.',
    image: 'https://i.ibb.co/8gC2MkLM/FB-IMG-1796449872142.jpg',
    imageAlt:
      'Students participating actively inside the Well-Smart Classroom at Shaileshwori English Boarding School',
  },
  {
    id: 'science-lab',
    title: 'Science Laboratory',
    subtitle: 'Hands-On Exploration & Observation',
    description:
      'Our Science Laboratory provides students with opportunities to explore scientific concepts through practical learning and observation. It supports curiosity, experimentation, scientific thinking, and a better understanding of theoretical knowledge through hands-on activities.',
    image: 'https://i.ibb.co/ycjjLzcV/FB-IMG-1796450032924.jpg',
    imageAlt:
      'Students exploring scientific concepts through practical observation in the Science Laboratory at Shaileshwori English Boarding School',
  },
];

export interface FacilityItem {
  id: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  imageObjectPosition?: string;
  illustrationType?: 'sanitation' | 'courtyard' | 'safety';
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'computer-lab',
    name: 'Computer Laboratory',
    category: 'Digital Literacy',
    description:
      'Our Computer Lab provides students with opportunities to develop computer knowledge, digital literacy, and essential technology skills. It supports practical learning and helps students become familiar with the use of computers in education and everyday life.',
    highlights: ['Computer knowledge', 'Digital literacy', 'Practical technology skills'],
    image: 'https://i.ibb.co/tMYcPqw2/FB-IMG-1796450269764.jpg',
  },
  {
    id: 'smart-classroom',
    name: 'Well-Smart Classroom',
    category: 'Interactive Learning',
    description:
      'Our Well-Smart Classroom supports an engaging and interactive learning environment. It encourages students to participate actively in classroom activities and makes teaching and learning more interesting through a modern classroom experience.',
    highlights: ['Interactive learning', 'Active participation', 'Modern classroom experience'],
    image: 'https://i.ibb.co/8gC2MkLM/FB-IMG-1796449872142.jpg',
  },
  {
    id: 'science-lab',
    name: 'Science Laboratory',
    category: 'Practical Inquiry',
    description:
      'Our Science Laboratory provides students with opportunities to explore scientific concepts through practical learning and observation. It supports curiosity, experimentation, scientific thinking, and a better understanding of theoretical knowledge through hands-on activities.',
    highlights: ['Practical observation', 'Hands-on activities', 'Scientific thinking'],
    image: 'https://i.ibb.co/ycjjLzcV/FB-IMG-1796450032924.jpg',
  },
  {
    id: 'classrooms',
    name: 'Well-Ventilated Classroom',
    category: 'Learning Spaces',
    description:
      'Comfortable and well-ventilated classrooms provide students with a pleasant learning environment that supports concentration, comfort, and effective classroom activities.',
    highlights: ['Pleasant learning environment', 'Supports concentration', 'Comfortable seating'],
    image: 'https://i.ibb.co/R4jYTCm5/FB-IMG-1796476425434.jpg',
    imageAlt: 'Well-ventilated classroom at Shaileshwori English Boarding School',
  },
  {
    id: 'playground',
    name: 'Open Playground',
    category: 'School Grounds',
    description:
      'An open playground provides students with space for physical activities, outdoor games, recreation, teamwork, and the development of healthy social relationships.',
    highlights: ['Physical activities & games', 'Recreation & teamwork', 'Healthy social relationships'],
    image: 'https://i.ibb.co/qF4dYfMV/FB-IMG-1796476490158.jpg',
    imageAlt: 'Open playground at Shaileshwori English Boarding School',
  },
  {
    id: 'sports',
    name: 'Sports & Athletics Facilities',
    category: 'Physical Education',
    description:
      'Dedicated spaces for team sports, track drills, and inter-house competitions that nurture teamwork and physical wellbeing.',
    highlights: ['Football & outdoor games', 'Track & fitness drills', 'Annual sports meet hosting'],
    image: CAMPUS_IMAGES.sports,
    imageAlt:
      'Students standing on the 1st, 2nd, and 3rd place podium during Sports Meet at Shaileshwori English Boarding School',
    imageObjectPosition: 'object-[center_28%]',
  },
  {
    id: 'sanitation',
    name: 'Clean Drinking Water & Sanitation',
    category: 'Health & Hygiene',
    description:
      'Filtered safe drinking water points and clean, regularly maintained restroom facilities supporting student health throughout the school day.',
    highlights: ['Purified drinking water stations', 'Separate hygienic washrooms', 'Daily school cleanliness checks'],
    illustrationType: 'sanitation',
  },
  {
    id: 'assembly-stage',
    name: 'Cultural & Assembly Courtyard',
    category: 'Community & Arts',
    description:
      'Multi-purpose gathering space for cultural programs, parent-teacher interactions, literary competitions, and annual functions.',
    highlights: ['Cultural stage events', 'Student presentations', 'Community gatherings'],
    image: CAMPUS_IMAGES.cultural,
  },
];

export type EventCategoryFilter =
  | 'All Activities'
  | 'Annual Sports'
  | 'Cultural Heritage & National Days'
  | 'Field Visits'
  | 'Reading Week & Classroom Learning';

export interface ActivityPhoto {
  id: string;
  categoryFilter: Exclude<EventCategoryFilter, 'All Activities'>;
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
}

export interface ActivityCategoryGroup {
  id: string;
  filterKey: Exclude<EventCategoryFilter, 'All Activities'>;
  title: string;
  description: string;
  photos: ActivityPhoto[];
}

export const ACTIVITY_CATEGORIES: ActivityCategoryGroup[] = [
  {
    id: 'annual-sports',
    filterKey: 'Annual Sports',
    title: 'Annual Sports',
    description:
      'Encouraging teamwork, physical fitness, discipline and sportsmanship through exciting sporting activities and competitions.',
    photos: [
      {
        id: 'sports-01',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'Annual Sports',
        title: 'Annual Sports · Track & Field Activities',
        caption: 'Students participating in organized school sports and athletics.',
        image: 'https://i.ibb.co/TfwbD2F/FB-IMG-1796411052585.jpg',
      },
      {
        id: 'sports-02',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'Annual Sports',
        title: 'Annual Sports · Team Spirit & Games',
        caption: 'Promoting teamwork, fair play, and active student participation.',
        image: 'https://i.ibb.co/HDzYgMKq/FB-IMG-1796411168957.jpg',
      },
      {
        id: 'sports-03',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'Annual Sports',
        title: 'Annual Sports · Discipline & Athletics',
        caption: 'Physical fitness and sportsmanship across school competitions.',
        image: 'https://i.ibb.co/8Db8kHBH/FB-IMG-1796411062439.jpg',
      },
      {
        id: 'sports-04',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'Annual Sports',
        title: 'Annual Sports · School Sports Activities',
        caption: 'Sports activities at Shaileshwori English Boarding School.',
        image: 'https://i.ibb.co/j9WRfYvW/IMG-20261207-WA0013.jpg',
      },
      {
        id: 'sports-05',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'Annual Sports',
        title: 'Annual Sports · Student Sports Participation',
        caption: 'Sports activities at Shaileshwori English Boarding School.',
        image: 'https://i.ibb.co/ZRfBN7M2/IMG-20261207-WA0021.jpg',
      },
    ],
  },
  {
    id: 'cultural-heritage',
    filterKey: 'Cultural Heritage & National Days',
    title: 'Cultural Heritage & National Days',
    description:
      'Celebrating our traditions, cultural diversity, national identity and important occasions while encouraging students to respect and preserve our heritage.',
    photos: [
      {
        id: 'cultural-01',
        categoryFilter: 'Cultural Heritage & National Days',
        categoryLabel: 'Cultural Heritage & National Days',
        title: 'Cultural Heritage · Traditional Celebration',
        caption: 'Honoring local traditions and cultural diversity at school.',
        image: 'https://i.ibb.co/9HdNx1Zt/FB-IMG-1796410753303.jpg',
      },
      {
        id: 'cultural-02',
        categoryFilter: 'Cultural Heritage & National Days',
        categoryLabel: 'Cultural Heritage & National Days',
        title: 'National Days · Student Cultural Program',
        caption: 'Respecting national identity and shared cultural values.',
        image: 'https://i.ibb.co/WWvQxtGh/FB-IMG-1796411231313.jpg',
      },
    ],
  },
  {
    id: 'field-visits',
    filterKey: 'Field Visits',
    title: 'Field Visits',
    description:
      'Taking learning beyond classroom walls through educational visits, practical exploration and real-world experiences.',
    photos: [
      {
        id: 'field-01',
        categoryFilter: 'Field Visits',
        categoryLabel: 'Field Visits',
        title: 'Field Visits · Outdoor Educational Exploration',
        caption: 'Connecting classroom knowledge with real-world observation.',
        image: 'https://i.ibb.co/k62BjXN4/FB-IMG-1796408742119.jpg',
      },
      {
        id: 'field-02',
        categoryFilter: 'Field Visits',
        categoryLabel: 'Field Visits',
        title: 'Field Visits · Practical Student Learning',
        caption: 'Guided educational excursions beyond classroom walls.',
        image: 'https://i.ibb.co/LdTwSYpV/FB-IMG-1796408731075.jpg',
      },
    ],
  },
  {
    id: 'reading-learning',
    filterKey: 'Reading Week & Classroom Learning',
    title: 'Reading Week & Classroom Learning Showcase',
    description:
      'Promoting reading habits, knowledge sharing, classroom engagement, creativity and interactive learning experiences.',
    photos: [
      {
        id: 'reading-01',
        categoryFilter: 'Reading Week & Classroom Learning',
        categoryLabel: 'Reading Week & Classroom Learning',
        title: 'Reading Week · Classroom Engagement',
        caption: 'Encouraging reading habits and interactive student learning.',
        image: 'https://i.ibb.co/Q7dqmXw9/FB-IMG-1796411215699.jpg',
      },
      {
        id: 'reading-02',
        categoryFilter: 'Reading Week & Classroom Learning',
        categoryLabel: 'Reading Week & Classroom Learning',
        title: 'Classroom Showcase · Knowledge Sharing',
        caption: 'Creative classroom participation and collaborative study.',
        image: 'https://i.ibb.co/0p4Ss6bV/FB-IMG-1796410972945.jpg',
      },
    ],
  },
];

export const ALL_ACTIVITY_PHOTOS: ActivityPhoto[] = ACTIVITY_CATEGORIES.flatMap(
  (group) => group.photos
);

export interface TestimonialItem {
  id: string;
  name: string;
  category: 'Parent' | 'Student';
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Sunita Thapa',
    category: 'Parent',
    quote:
      'As parents, we are happy and satisfied with Shaileshwori English Boarding School. We appreciate its quality education, disciplined environment, and dedicated teachers. We wish the school continued success and a bright future.',
  },
  {
    id: 'test-2',
    name: 'Ramesh Joshi',
    category: 'Parent',
    quote:
      'We are grateful to Shaileshwori English Boarding School for nurturing our children with knowledge, discipline, and good values. We truly appreciate its efforts and dedication.',
  },
  {
    id: 'test-3',
    name: 'Tanka Sharma',
    category: 'Student',
    quote:
      'I feel proud to be a student of Shaileshwori English Boarding School. The supportive teachers, friendly environment, and quality education make learning enjoyable and meaningful.',
  },
];

export type GalleryCategory = 'All' | 'School Building' | 'School Moments';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-09',
    title: 'Shaileshwori English Boarding School Building',
    category: 'School Building',
    caption: 'Official school building and grounds at Dhangadhi-5, Kailali.',
    image: 'https://i.ibb.co/67qzH1R3/file-00000000b528820887b01db5442cc819.png',
  },
  {
    id: 'gal-01',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/hJzQgKy6/FB-IMG-1796408770043.jpg',
  },
  {
    id: 'gal-02',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/k62BjXN4/FB-IMG-1796408742119.jpg',
  },
  {
    id: 'gal-03',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/rRm0WRMt/FB-IMG-1796408713169.jpg',
  },
  {
    id: 'gal-04',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/JwrfJbsf/FB-IMG-1796408475568.jpg',
  },
  {
    id: 'gal-05',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/5h9pyXbH/FB-IMG-1796408482501.jpg',
  },
  {
    id: 'gal-06',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/mCBN4rYv/FB-IMG-1796408544346.jpg',
  },
  {
    id: 'gal-07',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/B5T3yVZL/FB-IMG-1796408625790.jpg',
  },
  {
    id: 'gal-08',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/fzSv6dfr/FB-IMG-1796408612831.jpg',
  },
  {
    id: 'gal-10',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/TD4JhL73/IMG-20261207-WA0019.jpg',
  },
  {
    id: 'gal-11',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/GfLhvJGZ/IMG-20261207-WA0031.jpg',
  },
  {
    id: 'gal-12',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/pBd67hKT/IMG-20261207-WA0028.jpg',
  },
  {
    id: 'gal-13',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/QvYNDVxj/IMG-20261207-WA0026.jpg',
  },
  {
    id: 'gal-14',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/JW5bfYZH/IMG-20261207-WA0017.jpg',
  },
  {
    id: 'gal-15',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/wFRrHHg8/IMG-20261207-WA0011.jpg',
  },
  {
    id: 'gal-16',
    title: 'School Life & Activities',
    category: 'School Moments',
    caption: 'Official school photograph · Shaileshwori English Boarding School.',
    image: 'https://i.ibb.co/JRs4Z2wG/IMG-20261207-WA0009.jpg',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Where is Shaileshwori English Boarding School located?',
    answer:
      'The school is located in Dhangadhi-5, Kailali, Sudurpashchim Province, Nepal. Parents and visitors may visit the school office during working hours (Sunday to Friday) for school tours and direct guidance.',
  },
  {
    id: 'faq-2',
    question: 'What is the medium of instruction?',
    answer:
      'Instruction is conducted in English across core academic subjects, complemented by dedicated Nepali language instruction to ensure strong bilingual fluency.',
  },
  {
    id: 'faq-3',
    question: 'How can parents inquire about grade availability and admissions?',
    answer:
      'Because grade-level seat availability and academic schedules are updated each session, parents are encouraged to contact the school office directly by phone, email, or in person at Dhangadhi-5.',
  },
  {
    id: 'faq-4',
    question: 'What co-curricular activities are offered alongside academics?',
    answer:
      'Students participate in inter-house sports, cultural programs, literary quizzes, debates, science demonstrations, and educational excursions organized across the school calendar.',
  },
  {
    id: 'faq-5',
    question: 'Are school visits available for prospective families?',
    answer:
      'Yes. Prospective parents and guardians are welcome to visit the school during Sunday–Friday office hours to view classrooms, library facilities, and meet the academic office.',
  },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Academic Clarity',
    description: 'Strong conceptual understanding over rote memorization, taught patiently step by step.',
  },
  {
    number: '02',
    title: 'Character & Respect',
    description: 'Honesty, self-discipline, kindness toward peers, and respect for teachers and parents.',
  },
  {
    number: '03',
    title: 'Curiosity & Inquiry',
    description: 'Encouraging students to ask thoughtful questions in classrooms, laboratories, and libraries.',
  },
  {
    number: '04',
    title: 'Community Roots',
    description: 'Preparing confident learners who stay grounded in the values and culture of Kailali and Nepal.',
  },
];

export interface EducationPillar {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
}

export const EDUCATION_PILLARS: EducationPillar[] = [
  {
    id: 'learning-to-do',
    number: '01',
    title: 'Learning to Do',
    paragraphs: [
      'In an ever-changing world of work, individuals need to develop a wide range of skills and abilities. Learning to do is not limited to vocational training; it also involves developing practical knowledge, teamwork, communication, problem-solving, and social competencies that help individuals manage the challenges of professional and everyday life.',
    ],
  },
  {
    id: 'learning-to-live-together',
    number: '02',
    title: 'Learning to Live Together',
    paragraphs: [
      'Living together peacefully requires self-awareness, mutual respect, understanding, and appreciation of others. Through education, individuals learn to recognise and value both the similarities and differences among people.',
      'Participation in cultural activities, sports, teamwork, and shared goals helps overcome barriers created by race, religion, economic differences, and prejudice. It encourages cooperation, tolerance, friendship, and peaceful coexistence.',
    ],
  },
  {
    id: 'learning-to-know',
    number: '03',
    title: 'Learning to Know',
    paragraphs: [
      'Learning to know means developing the ability to understand, discover, and acquire knowledge throughout life. Children need to develop essential intellectual abilities such as thinking, memory, concentration, curiosity, and critical reasoning.',
      'These abilities provide the foundation for independent learning and help learners adapt to new information and changing circumstances throughout their lives.',
    ],
  },
  {
    id: 'learning-to-be',
    number: '04',
    title: 'Learning to Be',
    paragraphs: [
      'Learning to be focuses on the complete development of every individual. Children should be encouraged to discover and develop their potential through freedom of thought, imagination, creativity, and self-expression.',
      'Education should help every learner develop confidence, independence, sound judgement, personal responsibility, and the ability to make meaningful contributions to society.',
    ],
  },
];

export const PAGE_META: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Shaileshwori English Boarding School | Dhangadhi-5, Kailali, Nepal',
    description:
      'Shaileshwori English Boarding School in Dhangadhi-5, Kailali, Sudurpashchim Province, Nepal — Education with inspiration, encouragement and culture.',
  },
  about: {
    title: 'About Us | Shaileshwori English Boarding School',
    description:
      'Learn about the vision, mission, educational philosophy, core values, and Principal’s welcome at Shaileshwori English Boarding School in Dhangadhi-5, Kailali.',
  },
  academics: {
    title: 'Academics | Shaileshwori English Boarding School',
    description:
      'Explore academic stages, core subjects, teaching methodology, and student development programs at Shaileshwori English Boarding School.',
  },
  teachers: {
    title: 'Our Teachers | Shaileshwori English Boarding School',
    description:
      'Browse the faculty directory of Shaileshwori English Boarding School in Dhangadhi-5, Kailali by department and subject area.',
  },
  facilities: {
    title: 'Facilities | Shaileshwori English Boarding School',
    description:
      'Explore classrooms, science and computer laboratories, library, playground, sports facilities, and safe school amenities.',
  },
  events: {
    title: 'Events & Activities | Shaileshwori English Boarding School',
    description:
      'Discover student activities, sports competitions, cultural programs, exhibitions, and educational excursions.',
  },
  gallery: {
    title: 'Photo Gallery | Shaileshwori English Boarding School',
    description:
      'Browse school photographs featuring classrooms, library, laboratories, sports, and cultural activities.',
  },
  contact: {
    title: 'Contact Us | Shaileshwori English Boarding School',
    description:
      'Reach Shaileshwori English Boarding School at Dhangadhi-5, Kailali, Sudurpashchim Province, Nepal for school visits and inquiries.',
  },
};
